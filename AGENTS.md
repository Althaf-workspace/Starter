# Agent instructions

These instructions apply to all coding agents in this repository. Direct user instructions take precedence.

## Spec-driven development

At the start of a session, read `STATUS.md`, `memory/`, and any relevant spec.

For application work, decide whether the request starts a new spec or adds a task to an existing spec. If the choice is unclear, ask the user which spec the work belongs to or whether to start a new one. Small documentation or formatting changes can be made directly.

- **New spec.** Review three short files with the user in order before implementation. In `requirements.md`, list expected behavior and acceptance criteria with IDs. In `design.md`, outline the approach and key decisions. In `tasks.md`, list ordered tasks and how to verify them. Use `specs/<spec-name>/` for all three files.
- **Existing spec.** Add related work, including bug fixes and follow-ups, to that spec’s `tasks.md`. Reuse its acceptance criteria where applicable. If the request changes the requirements or design, review the affected sections with the user before implementation. Reuse answers and approvals already given.

Use short bullets and one-line task entries wherever possible. Ask focused questions when the answer affects the outcome. For the first product spec, capture any missing purpose, users, and main workflow in `memory/business-context.md`.

Keep implementation and verification thorough. Diagnose root causes, consider edge cases, and check that the change preserves expected behavior.

## Progress and handoff

- In `tasks.md`, use `ID`, `Task`, `Acceptance criteria`, `Status`, and `Notes` columns. Use `todo`, `in_progress`, `blocked`, or `done`.
- Work on one task at a time per spec. Mark it `in_progress` before starting and `done` after verification. For a blocked task, record the reason and next action.
- Update `STATUS.md` when a phase or task status changes. Keep one row per active spec and move it to completed once all tasks and acceptance checks are finished.

## Project memory

Keep reusable business facts, decisions, and technical constraints in `memory/`. Keep feature-specific details in the spec. Link important facts to their sources and label assumptions. When a decision changes, mark the old entry as superseded and link its replacement.

## Running and debugging

Use static checks. Leave the API, frontend, and project stopped. For runtime verification, guide the user through the VS Code debugger using `.vscode/launch.json`.
