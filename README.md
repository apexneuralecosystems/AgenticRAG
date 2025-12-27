# Agentic RAG (Private) — LitServe + FastAPI + React

A local-first research + writing assistant powered by **CrewAI agents**, exposed via **LitServe**, with a **FastAPI** backend and a modern **React + TypeScript + Tailwind** frontend.

## What you get

- **Agentic AI workflow**: Researcher + Writer agents
- **Local-friendly**: run in **SIMPLE_MODE** (no keys) or enable real agents with your own keys
- **Modern UI**: React frontend with history, export, themes, shortcuts
- **Clean API**: FastAPI `/api/*` endpoints + docs at `/docs`

## Prerequisites

- **Python**: 3.10+ recommended
- **Node.js**: 18+ (20+ recommended) for the React frontend

## Quickstart (recommended)

### macOS / Linux

```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# First run suggestion: SIMPLE_MODE=true (no API keys required)
./start_all_with_frontend.sh
```

Open:
- **React UI**: `http://localhost:3000`
- **FastAPI docs**: `http://localhost:5000/docs`

### Windows

```bat
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

start_all.bat
```

In a second terminal for the frontend:

```bat
cd frontend
npm install
npm run dev
```

Open **React UI** at `http://localhost:3000`.

## Manual run (3 terminals)

### Terminal 1 — LitServe (agents)

```bash
python server.py
```

### Terminal 2 — FastAPI backend

```bash
python app.py
```

### Terminal 3 — React frontend

```bash
cd frontend
npm install
npm run dev
```

## Configuration (.env)

Create a `.env` file in the repo root (this repo does not ship a `.env.example`).

### Minimal (fastest first run)

```bash
SIMPLE_MODE=true
```

### Full mode (real agents)

```bash
SIMPLE_MODE=false

# LLM (recommended)
OPENROUTER_API_KEY=your_key_here

# Optional: web search tool used by the researcher agent
SERPER_API_KEY=your_key_here

# Optional: if you prefer OpenAI-compatible env var
OPENAI_API_KEY=your_key_here

# Optional: FastAPI -> LitServe URL (only change if LitServe is not local)
LITSERVE_URL=http://localhost:8000
```

Notes:
- `SIMPLE_MODE=true` makes `server.py` return instant placeholder responses so you can verify the stack end-to-end.
- The frontend proxies `/api/*` to `http://localhost:5000` (see `frontend/vite.config.ts`).

## Ports & URLs

- **React frontend**: `http://localhost:3000`
- **FastAPI backend**: `http://localhost:5000`
  - Docs: `http://localhost:5000/docs`
  - Health: `http://localhost:5000/api/health`
- **LitServe API**: `http://localhost:8000`
  - Predict: `POST /predict`
  - Health: `GET /health`

## API endpoints (FastAPI)

- `POST /api/query` — submit a query
- `GET /api/history` — fetch history
- `DELETE /api/history` — clear history
- `GET /api/health` — health check (includes LitServe reachability)

## CLI usage

Start LitServe first:

```bash
python server.py
```

Then query from another terminal:

```bash
python client.py --query "What is quantum computing?"
```

## Testing

```bash
pytest -v
```

## Troubleshooting

### UI says “API server offline”

- Ensure **LitServe** is running: `python server.py` (port **8000**)
- Ensure **FastAPI** is running: `python app.py` (port **5000**)

### Port already in use

- Frontend port is configured in `frontend/vite.config.ts` (**3000**)
- FastAPI runs on **5000** (see bottom of `app.py`)
- LitServe runs on **8000** (see bottom of `server.py`)

### Slow responses in full mode

- The research agent may do web search + multi-step reasoning (30–60s is normal)
- For a quick sanity-check, set `SIMPLE_MODE=true` and restart `server.py`

## Project layout

- `server.py` — LitServe API, CrewAI agents, SIMPLE_MODE toggle
- `app.py` — FastAPI backend, proxies to LitServe, stores in-memory history
- `frontend/` — React UI (Vite/Tailwind/TypeScript)
- `client.py` — CLI client
- `test_server.py` — tests
