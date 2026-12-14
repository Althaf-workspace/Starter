# Technical context

## Current architecture

- The backend is an async FastAPI app under `backend/app/`.
- The frontend is a Vite and React app under `frontend/`.
- The root `Dockerfile` builds the frontend and serves it with the backend from one process.
- The backend uses Python 3.12 and a shared uv lockfile for Windows development and Docker. The Windows VS Code launch syncs the locked environment with uv before starting Uvicorn from `backend/.venv/Scripts/python.exe`.

Source: [README.md](../README.md), [Dockerfile](../Dockerfile), [backend project metadata](../backend/pyproject.toml), [VS Code launch settings](../.vscode/launch.json), and [VS Code tasks](../.vscode/tasks.json).

## Development constraints

- Agents do not run the API, frontend, or project. The user debugs runtime behavior in VS Code using `.vscode/launch.json`.

Source: [AGENTS.md](../AGENTS.md).

## Integrations and deployment constraints

No project-specific integrations or deployment constraints recorded yet.
