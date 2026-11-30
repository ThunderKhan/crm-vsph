import { test, expect } from "@playwright/test";

// Every API request is intercepted; no live database or credentials are used.
test.beforeEach(async ({ page }) => {
  await page.route("**/api/**", route => route.fulfill({ status: 503, json: { success: false } }));
});

test("shared route, legacy aliases, and dedicated superadmin entry", async ({ page }) => {
  for (const path of ["/", "/v2/login/client", "/v2/login/admin", "/v2/login/employee"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/v2\/login$/);
    await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  }
  await page.goto("/v2/login/superadmin");
  await expect(page.getByRole("heading", { name: "Superadmin login" })).toBeVisible();
});

test("desktop composition, keyboard focus, validation and password visibility", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/v2/login");
  await expect(page.locator(".crm-login-brand")).toBeVisible();
  await expect(page.getByText("Building What's Next.", { exact: true })).toBeVisible();
  await expect(page.getByText("Relationship intelligence", { exact: false })).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Work email")).toBeFocused();
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  expect(await page.getByLabel("Work email").evaluate(input => input.validity.valueMissing)).toBe(true);
  await page.getByLabel("Work email").fill("test@example.invalid");
  await page.getByLabel("Password", { exact: true }).fill("fixture-password");
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(page.getByLabel("Password", { exact: true })).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(page.getByLabel("Password", { exact: true })).toHaveAttribute("type", "password");
});

test("mobile and reduced motion keep the form usable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/v2/login");
  await expect(page.locator(".crm-login-brand")).toBeHidden();
  await expect(page.getByRole("img", { name: "VSPH" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toHaveCSS("transition-duration", "0s");
});

test("loading prevents duplicate submission and rejected credentials are recoverable", async ({ page }) => {
  let requests = 0;
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route("**/api/auth/login", async route => {
    requests++;
    expect(route.request().postDataJSON()).toEqual({ email: "test@example.invalid", password: "fixture-password" });
    await gate;
    await route.fulfill({ status: 401, json: { success: false, message: "Invalid password" } });
  });
  await page.goto("/v2/login");
  await page.getByLabel("Work email").fill("test@example.invalid");
  await page.getByLabel("Password", { exact: true }).fill("fixture-password");
  try {
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(page.getByRole("button", { name: "Signing in…" })).toBeDisabled();
    await expect.poll(() => requests).toBe(1);
    await page.getByLabel("Password", { exact: true }).press("Enter");
    expect(requests).toBe(1);
  } finally {
    release();
  }
  await expect(page.getByRole("alert")).toContainText("Check your email and password");
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeEnabled();
  expect(await page.evaluate(() => localStorage.getItem("vsph_auth_token"))).toBeNull();
  expect(requests).toBe(1);
});

for (const [role, target] of [["ADMIN", "/v2/dashboard"], ["SUPER_ADMIN", "/superadmin"]]) {
  test(`successful ${role} login retains session and routes by response role`, async ({ page }) => {
    const user = {
      id: 101, name: "Fixture User", email: "test@example.invalid", role,
      orgRole: role === "ADMIN" ? "ORG_ADMIN" : "",
      isTenantOwner: role === "ADMIN", tenantId: role === "ADMIN" ? 12 : null,
      tenantName: role === "ADMIN" ? "Fixture organization" : null,
      tenantCode: role === "ADMIN" ? "FIXTURE" : null,
      modules: null, moduleActions: null,
    };
    await page.route("**/api/auth/login", route => route.fulfill({
      status: 200, json: { success: true, token: "synthetic-test-token", user },
    }));
    await page.goto("/v2/login");
    await page.getByLabel("Work email").fill(user.email);
    await page.getByLabel("Password", { exact: true }).fill("fixture-password");
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(page).toHaveURL(url => url.pathname === target);
    const session = await page.evaluate(() => ({
      token: localStorage.getItem("vsph_auth_token"),
      role: localStorage.getItem("vsph_user_role"),
      modules: localStorage.getItem("vsph_user_modules"),
      actions: localStorage.getItem("vsph_user_actions"),
    }));
    expect(session).toEqual({ token: "synthetic-test-token", role, modules: "null", actions: "null" });
  });
}

test("microinteractions reverse without changing password or control geometry", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/v2/login");
  const email = page.getByLabel("Work email");
  const password = page.getByLabel("Password", { exact: true });
  await email.focus();
  await expect(page.locator('label[for="email"]')).toHaveCSS("color", "rgb(0, 105, 200)");
  await password.fill("fixture-password");
  const toggle = page.locator(".crm-login-password-toggle");
  const before = await toggle.boundingBox();
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(password).toHaveAttribute("type", "password");
  await expect(password).toHaveValue("fixture-password");
  await expect(toggle.locator('[data-visible="true"]')).toHaveCSS("opacity", "1");
  await expect(toggle.locator('[data-visible="false"]')).toHaveCSS("opacity", "0");
  expect(await toggle.boundingBox()).toEqual(before);
});

test("Caps Lock feedback is contextual and reduced motion removes animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/v2/login");
  const password = page.getByLabel("Password", { exact: true });
  await password.focus();
  await password.evaluate(input => {
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "A", bubbles: true, modifierCapsLock: true }));
  });
  await expect(page.getByText("Caps Lock is on", { exact: true })).toBeVisible();
  await expect(password).toHaveAttribute("aria-describedby", "login-caps-lock");
  await page.getByLabel("Work email").focus();
  await expect(page.getByText("Caps Lock is on", { exact: true })).toHaveCount(0);
  await expect(page.locator(".crm-login-toggle-icon").first()).toHaveCSS("transition-duration", "0s");
  await expect(page.locator(".crm-login-arrow-layer")).toHaveCSS("transition-duration", "0s");
});
