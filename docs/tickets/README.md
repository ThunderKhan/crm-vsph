# CRM ticket workflow

Use this workflow for substantial features, multi-session work, high-risk changes or work that needs sequencing. Small isolated fixes can use an equivalent concise acceptance checklist in the authorized task or PR; avoid bureaucracy.

## Tracker and ownership

Default for this fork: version-controlled Markdown tickets in this directory, one file per approved ticket (`CRM-NNN-short-slug.md`), using [TEMPLATE.md](TEMPLATE.md). Allocate the next unused ID from the current tracker after checking Git. A feature spec belongs under docs/; reference it, do not duplicate it. If the team explicitly chooses GitHub Issues, use issues as the authoritative ticket records and link them from [STATE.md](../../STATE.md) instead of maintaining parallel Markdown tickets. Do not create external issues or labels without authorization.

Use the vendored [to-tickets skill](../../.agents/skills/09-engineering/to-tickets/SKILL.md) for approved planning requests. This repository's local tracker, template and statuses replace that skill's generic .scratch path and tracker-setup instructions; do not run an unrelated setup command or alter vendored files.

## Plan

1. Read the state, relevant specs, implementation baseline and standing engineering rules. Clarify unresolved product or policy decisions before implementation.
2. Propose the fewest independently verifiable vertical slices: one meaningful behavior through the necessary layers, with its tests. For example, a scoped CRM metric can include query, authorization, API and UI if small; separate backend and frontend tickets if a documented contract and independently verifiable boundary justify it. Avoid creating all schemas, then all endpoints, then all UI.
3. Define required reading, scope, non-goals, dependencies, risk, observable acceptance criteria and verification. Keep dependencies real, acyclic and explicit. Foundation work or mechanical expand–migrate–contract refactors are exceptions when necessary; document why.
4. Obtain approval for scope and ticket breakdown before implementation. Publish only approved tickets in the chosen tracker and index active work in STATE.md.

## Lifecycle

| Status | Meaning |
| --- | --- |
| DRAFT | Proposed; not authorized for implementation. |
| BLOCKED | Approved but awaiting a dependency, decision or prerequisite. |
| READY | Approved, dependencies verified, acceptance criteria clear. |
| IN_PROGRESS | Claimed by a session/owner on a named branch. |
| IN_REVIEW | Implementation and initial checks recorded; independent review or integration pending. |
| DONE | Criteria verified, required review resolved, and changes integrated into the intended target or explicitly accepted by the maintainer. |
| CANCELLED | Explicitly withdrawn; retain reason and history. |

## Execute and verify

- Start only READY tickets. Verify dependency evidence and current base; claim the ticket with a branch/owner. A fresh session should be able to proceed from the ticket and linked docs.
- Follow [AGENTS.md](../../AGENTS.md) and [ENGINEERING.md](../../ENGINEERING.md). Read only relevant skills. Preserve scope, contracts, permissions and existing architecture.
- Run the applicable checks; record commands, actual outcomes, revision and limitations. Mark each criterion with evidence. Include negative cases and rollback considerations for high-risk changes.
- For substantial changes, have a separate reviewer inspect the ticket, diff and tests without relying on the implementer's verdict. If independent review is unavailable, say so and keep the required review pending. Do not claim a test passed without execution.
- Keep IN_REVIEW until the completion conditions are satisfied. Commit, push, merge and deploy only within authorization.

## Handoff and parallelism

Update the ticket with evidence, remaining risks and precise next action at meaningful checkpoints or session end. Update STATE.md with only active status, links, blockers and next steps; retain detailed history in tickets/PRs/Git. Never include credentials or customer data. The optional vendored handoff skill may create a temporary session summary, but it does not replace the persistent tracker.

Use separate branches/worktrees for independent tickets only. Coordinate shared API contracts, migrations and files. One designated integrator reconciles the state ledger after parallel work; agents should not overwrite one another's state. If the ledger conflicts with Git or ticket evidence, verify and reconcile it instead of treating it as truth. Never interpret a pending ticket as permission to implement it.
