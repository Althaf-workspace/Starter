# Project memory

This folder holds durable context that helps a future user or agent continue work. Read it at the start of each session and update it when the project gains a lasting fact or decision.

- [business-context.md](business-context.md): product purpose, users, business workflows, domain terms, and business constraints.
- [decisions.md](decisions.md): decisions that affect multiple features, with reasons and links to the related spec.
- [technical-context.md](technical-context.md): verified architecture, integration boundaries, and technical constraints.

Requirements and implementation tasks belong in `specs/<change-name>/`, while their progress summary belongs in root `STATUS.md`. Record a fact here only when it is supported by the user, an existing spec, or inspected repository files. Label assumptions and unanswered questions. Do not store secrets, credentials, or personal data here.
