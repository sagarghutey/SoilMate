# SoilMate – deployment notes

## Run locally on Windows
1. Install Node.js 20 or newer.
2. Open this folder in VS Code terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed in the terminal (usually http://localhost:5000).

## Deploy as one service on Render
- Create a GitHub repository and upload the contents of this folder (package.json must be at repository root).
- In Render, create a **Web Service** connected to that repository.
- Runtime: Node.
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Node version: 20 or newer.
- No environment variables are required for the demo weather fallback.

The server listens on `0.0.0.0` and uses Render's `PORT`.

## Important project limitations
- Soil image scoring is performed in the browser using image color/texture heuristics; it is an educational estimate, not a laboratory soil test or validated AI diagnosis.
- Weather uses demo values if no OpenWeather API key is configured.
- The Express API storage implementation is in-memory and resets when the service restarts. The main browser-side progress storage uses local storage.
- Free web services may sleep when idle and take a short time to wake.
