# Sentra — Multilingual Toxic Comment Classification (Frontend)

Frontend-only build for the Multilingual Toxic Comment Classification project.
No backend is connected yet — all analysis results are produced by a mock
service so the UI can be demoed end-to-end.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

To produce a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    home/        Landing page (hero, background, info sections)
    layout/      TopBar, Sidebar, DashboardShell
    analyzer/    Comment Analyzer, example chips, result card, gauge, explainability
    training/    Training stage visualization, metrics, confusion matrix
    history/     Session-only history accordion
    youtube/     YouTube Analyzer (disabled skeleton — not functional yet)
    about/       About section
    ui/          Shared building blocks (Button, Card, Badge, ProgressBar, ThemeToggle)
  context/       ThemeContext (dark/light), AppStateContext (nav + session history)
  data/          mockData.js — all demo content, isolated from UI and services
  services/      analyzeService.js — mock analyzer; swap the fetch stub for POST /analyze
  config/        thresholds.js — Neutral/Caution/Toxic cut points, easy to retune later
```

## Connecting the real backend

`src/services/analyzeService.js` documents the expected `POST /analyze`
request/response contract at the top of the file. Replace the body of
`analyzeComment()` with the real `fetch` call — no other file needs to change,
since components only ever import `analyzeComment` and never the mock
directly.

## Notes

- History is in-memory only (React state) and clears on refresh — no storage
  is used, per the spec.
- Severity thresholds live in one file (`src/config/thresholds.js`) so they
  can be retuned without touching any component.
- The YouTube Analyzer section is intentionally non-functional — inputs and
  buttons are disabled, ready to be wired to the YouTube Data API later.
- Model metrics (accuracy/precision/recall/F1/test loss) are the real
  measured values supplied in the brief; nothing there is invented.
