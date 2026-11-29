# VSPH CRM — product context

Status: existing-product baseline for discovery and design, not a new feature specification. Derived from [README.md](README.md), [ENGINEERING.md](ENGINEERING.md), [onboarding migration](docs/CRM_ONBOARDING_MIGRATION.md) and [role/task workflow](docs/CRM_ROLE_AND_TASK_WORKFLOW.md). Verify current behavior against code and tests; historical documentation may drift.

## Purpose and audiences

VSPH CRM is a multi-tenant enterprise workspace for client organizations to manage customer relationships and related work. The central VSPH platform provisions organizations and CRM entitlements. Platform superadmins use a distinct internal support/control experience; organization administrators/owners and employees use the client CRM under their authorized tenant and module scope.

## Existing product surface

- Client dashboard and CRM modules for accounts, contacts, opportunities, projects, campaigns and tasks.
- Team administration, invitations, roles and module grants for authorized organization administrators/owners.
- Central-platform onboarding and entitlement integration; see [integration contract](docs/INTEGRATION_CONTRACT.md).
- Separate platform support/control surface. Do not conflate platform-wide access with organization-level access.

These are documented capabilities, not a fresh runtime acceptance result. Confirm actual routes and permissions for the feature being changed.

## Product and experience constraints

- Preserve tenant isolation, server-side authorization, entitlements, established navigation and accepted workflows.
- Prefer practical, trustworthy, compact interfaces, accurate data, accessible interactions and clear failure/empty states.
- Follow [organization design](DESIGN.md), [CRM design](frontend/DESIGN.md) and the design precedence in [ENGINEERING.md](ENGINEERING.md). No new branding or global redesign is approved here.
- Do not fabricate KPIs, sample customer data, unapproved metrics or features. Use synthetic local fixtures for testing.

## Discovery decisions still required

Dashboard target users, metric definitions, time ranges, role-specific visibility, data freshness, actions and layout remain subject to discovery and approval. The dashboard ownership versus tenant-wide list policy is unresolved. This document neither resolves it nor authorizes implementation. Capture approved feature-specific requirements under docs/ and link them from the relevant tickets.
