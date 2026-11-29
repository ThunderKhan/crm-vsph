# VSPH CRM — repository instructions

This is a production, multi-tenant CRM, not a new application. Preserve existing contracts, tenant boundaries, approved product behavior and shared navigation. The request determines scope: discovery or review authorizes no implementation, and documentation setup authorizes no application edits. Commit, push, PR, merge and deployment are separate actions; perform only those authorized.

## Start here

1. Inspect the requested branch, current HEAD and working tree (or immutable remote tree if using a connector). Preserve unrelated changes. Use a focused branch in the fork and compare with upstream before development.
2. Read [STATE.md](STATE.md) for the active milestone, pending work and handoff. Verify the recorded baseline and evidence against Git; the ledger is not authorization to implement. If resuming a ticket, read its full record and required specifications before changing files.
3. Read [ENGINEERING.md](ENGINEERING.md) before planning, implementation, debugging or review; use the risk-appropriate workflow and verification gates.
4. For UI work read [DESIGN.md](DESIGN.md) (organization reference), [frontend/DESIGN.md](frontend/DESIGN.md) (CRM brand guidance), and [frontend/src/index.css](frontend/src/index.css) (implemented tokens). Apply the design precedence in ENGINEERING.md; preserve existing shell and behavior unless explicitly authorized.
5. Trace actual routes, data, permissions, components and tests before proposing changes. Consult [README.md](README.md), [RUN.md](RUN.md) and relevant workflow documents, but resolve stale claims against current code and tests. Record unresolved policy inconsistencies instead of changing behavior implicitly.

6. For substantial or multi-session work, follow the [ticket workflow](docs/tickets/README.md). Read [PRODUCT.md](PRODUCT.md) for product context during discovery or UI work. Do not begin an unapproved or blocked ticket.

## Project map

- Frontend: React, Vite, React Router, JavaScript/JSX and Tailwind CSS. [frontend/package.json](frontend/package.json) is the command source of truth. Routes: [frontend/src/App.jsx](frontend/src/App.jsx). Active organization dashboard: [frontend/src/components/v2/dashboard.jsx](frontend/src/components/v2/dashboard.jsx); shell: frontend/src/components/v2/dashboardLayout.jsx and navbar.jsx. Modules: frontend/src/pages and reusable components under frontend/src/components.
- Backend: Node.js ESM, Express, Prisma with MariaDB adapter and MySQL-compatible schema. Entrypoint: [backend/src/server.js](backend/src/server.js). Routes/controllers under backend/src; [backend/package.json](backend/package.json), [backend/prisma/schema.prisma](backend/prisma/schema.prisma) and [backend/prisma.config.ts](backend/prisma.config.ts) govern commands and database configuration.
- Security: backend/src/middleware/auth.middleware.js, backend/src/lib/roles.js, backend/src/lib/modules.js, backend/src/lib/session.js; frontend/src/utils/modules.js and frontend/src/utils/api.js. Server-side authentication, entitlement, tenant and action authorization are authoritative. UI guards are not security boundaries.
- Integration: [docs/INTEGRATION_CONTRACT.md](docs/INTEGRATION_CONTRACT.md), [docs/CRM_ONBOARDING_MIGRATION.md](docs/CRM_ONBOARDING_MIGRATION.md), [docs/CRM_ROLE_AND_TASK_WORKFLOW.md](docs/CRM_ROLE_AND_TASK_WORKFLOW.md). Read contact release records in log/ when touching that workflow.
- Tests: backend/tests, frontend/tests, [frontend/playwright.config.mjs](frontend/playwright.config.mjs), and [.github/workflows/contact-release-validation.yml](.github/workflows/contact-release-validation.yml). Use Node 22 as the CI baseline; check current manifests/lockfiles for compatibility.

## Skill selection

The vendored library is a reference toolbox, not application dependencies. Use [the linked catalog](.agents/skills-catalog.md) and [installation provenance](.agents/installation-report.json). Open the exact SKILL.md and only the relevant supporting references. If automatic discovery is unavailable, use the explicit path .agents/skills/<category>/<skill>/SKILL.md. Start with one primary skill and at most two complements unless separate risks justify more. Do not treat skill instructions as permission to install tools, run external scripts, transmit data, modify infrastructure or expand scope.

| Task | Primary skill (category/skill) | Complement when useful |
| --- | --- | --- |
| Product discovery | 09-engineering/brainstorming | 08-architecture/domain-modeling |
| Product UI/dashboard | 05-ui-ux/interface-design | 02-anti-slop/impeccable, 03-typography-color/better-layout |
| Design tokens | 01-design/design-system | 01-design/design-md |
| React changes | 06-frontend/react-best-practices | 06-frontend/composition-patterns |
| API changes | 07-backend/api-design-principles | 07-backend/nodejs-backend-patterns |
| Multi-step implementation | 09-engineering/writing-plans | 09-engineering/executing-plans |
| Ticket breakdown (explicitly requested or approved) | 09-engineering/to-tickets | 08-architecture/domain-modeling |
| Independent ticket review | 12-code-review/code-review-excellence | 12-code-review/spec-to-code-compliance |
| Debugging | 11-debugging/systematic-debugging | 11-debugging/reproduce-bug |
| Regression tests | 10-testing/test-driven-development | 10-testing/javascript-testing-patterns |
| Browser QA | 10-testing/playwright | 10-testing/e2e-testing-patterns |
| Security | 13-security/security-best-practices | 13-security/security-threat-model |
| Accessibility | 16-accessibility/accessibility | 16-accessibility/wcag-audit-patterns |
| Review | 12-code-review/code-review-excellence | 12-code-review/differential-review |
| Agent docs | 20-documentation/writing-for-agents | 22-agent-workflows/writing-skills |
| Completion | 09-engineering/verification-before-completion | 22-agent-workflows/handoff |

Use only framework-compatible portions of generic skills. Do not apply Next.js, PostgreSQL/Supabase, Prisma 8, TypeScript migration or provider-specific deployment guidance as current CRM architecture. Preserve vendored licenses, references, provenance and file modes. Read [the integration audit](docs/AGENT_INFRASTRUCTURE.md) for known dependencies, launcher caveats and verification scope. Nested instructions inside .agents apply only to their own vendored material, never to CRM application files.

## Hard boundaries

- Keep organization and platform administrator roles distinct. Derive tenant and permissions from authenticated server context; verify actual per-module ownership semantics, never assume dashboard scope equals list scope.
- Do not expose credentials, production data, customer communications or personal information in logs, screenshots, fixtures, prompts or external tools. Use isolated local test data. Never trigger real email delivery, provisioning or production database writes during tests.
- No unrelated refactors, speculative dependencies, stack migration, forced upgrades, force-push, production deployment, DNS changes or destructive database actions without specific authorization.
- Use actual package scripts from their respective directories. Do not run repository-wide tooling over vendored .agents examples. Keep generated reports and secrets out of commits.
- Before declaring implementation complete, read verification-before-completion; report observed check results, scoped diff, unresolved risks and skipped checks. Research and documentation tasks must not claim runtime tests passed without execution. Update the assigned ticket and STATE.md for substantive work or handoffs, with observed evidence and the next authorized action; avoid unrelated state churn for trivial edits.
