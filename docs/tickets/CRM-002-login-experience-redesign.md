# CRM-002 — Login experience redesign

- Status: IN_REVIEW (implementation on branch; runtime verification and independent review pending)
- Feature/spec: approved Concept A, architectural brand split (30 November 2026)
- Blocked by: local build, browser and independent review evidence before DONE
- Owner/session: ChatGPT implementation session
- Branch/base revision: feat/login-redesign / c5a14277df2b7166f642de0e16ebebee3d6ef27e
- Risk: standard UI, authentication-sensitive

## Objective

Replace promotional clutter with a restrained, recognizable VSPH authentication gateway on the actual React/Vite route.

## Required reading

AGENTS.md, ENGINEERING.md, STATE.md, PRODUCT.md, DESIGN.md, frontend/DESIGN.md, frontend/src/index.css and ticket workflow. Skills: interface-design, impeccable (shape, operate, craft-floor), better-layout and verification-before-completion.

## Scope

60:40 desktop split with form first, authentic dark logo, white form surface, inset navy panel with static progress-line SVG and official headline. Mobile hides decorative panel. Refine controls, focus, loading, password visibility and accessible errors. Reuse tokens; preserve route and backend contracts, session keys, response-driven navigation, invite path and legacy aliases. HTTP error copy now distinguishes rejected credentials, access denial, throttling and connection failure without exposing raw HTTP error details.

## Microinteraction follow-up (30 November 2026)

Explicitly requested on the same branch. Keep Concept A and authentication contracts. Add interruptible password icon transitions, focused field label feedback, contextual Caps Lock warning, stable submit label and indicator, pointer-capability-gated hover feedback, and a brief inline error entrance. Use CSS only for motion, no new dependencies, no page entrance or looping decorative artwork, no artificial authentication delay. Reduced motion disables all new transforms, transitions and animations. Additional browser cases cover rapid visibility reversal, geometry, focus, Caps Lock and reduced motion. Skills consulted: better-motion (including icon-transitions and transitions references), emil-design-eng, animation-performance, verification-before-completion.

- [ ] Execute motion regression cases, inspect default/hover/focus/pressed/loading/error and reduced-motion behavior, including rapid reversal and narrow mobile. Browser verification pending.
- Source verification: unchanged handleLogin function, no route, API, session or dependency changes. Runtime verification NOT RUN: fresh git ls-remote failed with "Could not resolve host: github.com" in the execution environment.

## Out of scope

Backend, auth protocol, authorization, onboarding, dependency upgrades, global design changes, deployment, merge and unrelated dashboard work.

## Acceptance criteria

- [x] Source implements approved composition in live route components; no standalone prototype.
- [x] Source preserves login endpoint, payload, session keys and response-role redirects.
- [x] Source provides labeled fields, autocomplete, 44px password toggle, loading, alert, reduced-motion styles and responsive layout.
- [ ] Render and inspect desktop, 320px mobile, zoom, keyboard and error/loading states; verify contrast.
- [ ] Build, lint and login browser tests pass; verify real authentication on isolated local fixtures, including client and platform roles, invitation and negative cases.
- [ ] Independent review resolved and maintainer acceptance/integration recorded.

## Verification plan

From frontend: npm ci; npm run build; npm run lint; install Playwright using the existing CI no-save/no-lock approach if unavailable; npx playwright install chromium; npx playwright test --config=playwright.login.config.mjs. Capture desktop/mobile screenshots of the real route. Use isolated backend fixtures for authentication and never production credentials. Compare baseline failures; do not modify unrelated code. Rollback by reverting this focused branch change.

## Evidence and review

- Baseline: c5a14277df2b7166f642de0e16ebebee3d6ef27e (fork and upstream main matched).
- Implementation: this commit on feat/login-redesign; inspect Git for exact revision.
- Source contract inspection: endpoint, payload, session fields, navigation preserved; route file unchanged.
- Build/lint/browser/backend runtime: NOT RUN — execution environment cannot resolve GitHub or obtain the private checkout; connector only.
- Independent review: Pending. No production clearance.

## Handoff

Next authorized action: fetch branch locally, execute verification and inspect rendered page; review before any merge or deployment. Updated: 2026-11-30.
