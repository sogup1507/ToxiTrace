# ToxiTrace Frontend

React and Vite interface for ToxiTrace. For the project overview and model setup, see the [root README](../README.md).

## Run locally

From the project root:

```cmd
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, typically `http://localhost:5173`.

Start the [backend](../backend/README.md) separately to use the Comment Analyzer.

## API configuration

The frontend sends comment analysis requests to the relative endpoint `POST /analyze` through `src/services/analyzeService.js`.

During local development, Vite proxies these requests to the FastAPI backend running at `http://127.0.0.1:8000`. This configuration is defined in `vite.config.js`.

## Source structure

```text
src/
├── components/   # Home, dashboard, analyzer and shared UI
├── config/       # API configuration and severity thresholds
├── context/      # Theme and application state
├── data/         # Demo content
└── services/     # Backend API integration
```

## Other npm commands

```cmd
npm run build
npm run preview
npm run lint
```

`build` creates the production build, `preview` serves it locally, and `lint` checks the source code.