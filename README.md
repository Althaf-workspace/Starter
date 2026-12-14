# Single deployment starter

This is a small reference layout based on the parent FinanceAgent project. It uses async FastAPI routes for `/api/*` and Vite + React for the UI. The UI uses Tailwind CSS, generated shadcn/ui components, and a React Bits text animation. Its API request uses `async`/`await` and cancels an in-flight request when the component unmounts. The root `Dockerfile` builds the frontend, copies `dist` into the backend image, and serves both from one process on port 8080. No database or worker is included in this minimal example.

## Agent workflow

Start a spec for new application work or add a task to an existing spec for a related change. Use the short workflow in [AGENTS.md](AGENTS.md) and track active specs in [STATUS.md](STATUS.md).

```text
Starter/
├── Dockerfile              one web/API image
├── backend/
│   ├── pyproject.toml     backend dependencies and Python version
│   ├── uv.lock            resolved backend dependencies
│   └── app/
│       ├── main.py         API registration and SPA static files
│       └── api/routes.py   async example routes
├── frontend/
│   ├── vite.config.ts      local /api proxy
│   ├── components.json     shadcn/ui and React Bits registries
│   └── src/
│       ├── App.tsx         example page
│       ├── lib/api.ts      async API request
│       ├── components/ui/  generated shadcn components
│       └── components/BlurText.tsx  React Bits component
└── .vscode/
    ├── launch.json        debugger configurations
    └── tasks.json         backend dependency sync before debugging
```

## Debug in VS Code (Windows)

1. Open the project root (the folder containing `.vscode`) in VS Code. Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and the VS Code Python and JavaScript debugger extensions if prompted. Restart VS Code after installing uv so tasks can find it on `PATH`.
2. Set a breakpoint inside `health()` in `backend/app/api/routes.py`. Select **Backend: FastAPI** in Run and Debug and press F5. VS Code runs `uv sync --locked --python 3.12` in `backend` before starting Uvicorn. Once it starts, open `http://127.0.0.1:8000/api/health` and continue past the breakpoint to see `{"status":"ok"}`. The API docs are at `http://127.0.0.1:8000/api/docs`.
3. In another VS Code terminal in `frontend`, install the frontend dependencies and start Vite:

   ```powershell
   npm ci
   npm run dev
   ```

4. Select **Frontend: Chrome** in Run and Debug and press F5. Set a breakpoint in `frontend/src/lib/api.ts` or `frontend/src/App.tsx`, then refresh the page. Vite proxies `/api` to the backend debugger on port 8000.

To set up the backend manually, run `uv sync --locked --python 3.12` from `backend`. This creates `backend/.venv/Scripts/python.exe` for the Windows debugger. When changing dependencies in `pyproject.toml`, run `uv lock` from `backend` and include the updated `uv.lock` with the change.

## Add UI components

Run these from `frontend` when you want more components:

```powershell
npx shadcn@latest add input
npx shadcn@latest add @react-bits/BlurText-TS-TW
```

The starter already includes shadcn `Button` and `Card` plus React Bits `BlurText`. Tailwind CSS v4 is configured in `vite.config.ts` and `src/styles.css`. Keep network and database work in async functions; ordinary React render functions remain synchronous.

## Build one deployment image

Build and run the image from the project root:

```powershell
docker build -t single-deployment-starter .
docker run --rm -p 8080:8080 single-deployment-starter
```

Open `http://localhost:8080` for the UI and `http://localhost:8080/api/hello` for the API. An externally supplied `PORT` can override 8080 in the container.
