# SYNAPSE

SYNAPSE is an HCI course project prototype for an adaptive cognitive operating system. The interface demonstrates a user-centered adaptive dashboard that responds to mode changes, task activity, cognitive load signals, and contextual AI-style recommendations.

## Implemented Prototype

- Login experience using `favicon.png`
- Adaptive dashboard using `dashboard_logo.png` as the dashboard brand and watermark
- Workspace modes: Study, Focus, Deep Work, Creative, Calm, and Presentation
- Morphing center canvas with mode-specific layouts
- Task system with active task selection and completion feedback
- Interaction metrics persisted in `localStorage`
- Deterministic AI insight panel shaped like the planned DeepSeek JSON output
- Command bar for quick adaptation actions
- Responsive desktop and mobile layout
- HCI evaluation panel with usability signals, snapshots, and exportable JSON reports

## HCI Mapping

- Adaptive dashboard: Cognitive Load Theory
- Mode switching: Mental models and flexibility
- AI suggestions: Human-centered AI
- Minimal focus states: Nielsen usability heuristics
- Emotional calm mode: Affective computing
- Local metrics: Visibility of system status
- Evaluation snapshots: SUS discussion, cognitive load reporting, and task analysis evidence

## Run Locally

```bash
npm install
npm run dev
```

The app runs on Vite. If PowerShell blocks `npm.ps1`, use `npm.cmd` instead.

To enable the DeepSeek-backed cognitive analysis button, run the API proxy in a second terminal:

```bash
npm run api
```

## DeepSeek Integration Note

Do not expose the DeepSeek API key in frontend code. SYNAPSE now includes a small backend proxy at `server/deepseek-proxy.js` that reads `DEEPSEEK_API_KEY` or the local `DeepSeek API.txt` file and returns structured cognitive-analysis JSON to the dashboard.
