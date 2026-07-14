const fs = require('fs');
const path = require('path');

// 0. cPanel Startup & Crash Logger
// Since cPanel Node.js apps hide standard error outputs under a generic 503 error page,
// we intercept all uncaught exceptions/rejections and write them to a file for easy debugging.
const logFile = path.join(__dirname, 'passenger_crash.log');
fs.writeFileSync(logFile, `[${new Date().toISOString()}] Server starting up...\n`);

function logError(err) {
  const message = `[${new Date().toISOString()}] ERROR: ${err.stack || err}\n`;
  fs.appendFileSync(logFile, message);
}

process.on('uncaughtException', (err) => {
  logError(err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  logError(reason);
});

const express = require('express');
const dotenv = require('dotenv');

// Determine if we are running in development or production mode
const dev = process.env.NODE_ENV !== 'production';

// 1. Load Backend Environment Variables
// We check the 'backend' folder since that is where the main .env config lies.
const backendEnvPath = path.join(__dirname, 'backend', '.env');
const rootEnvPath = path.join(__dirname, '.env');
let envFileUsed = '';

if (fs.existsSync(backendEnvPath)) {
  dotenv.config({ path: backendEnvPath });
  envFileUsed = backendEnvPath;
} else if (fs.existsSync(rootEnvPath)) {
  dotenv.config({ path: rootEnvPath });
  envFileUsed = rootEnvPath;
} else {
  dotenv.config();
}

// Pass env path down to the backend's dotenv loader
process.env.ENV_FILE = envFileUsed;

// 2. Set Up the Express Application
const server = express();
const PORT = process.env.PORT || 5000;

// Import Express backend application and DB connection function
const { app: backendApp, connectDB } = require('./backend/server');

// Mount backend API routes (routes are prefixed inside backendApp, e.g. /api/auth)
server.use(backendApp);

// 3. Auto-Detect and Serve the Next.js Frontend
const staticOutPath = path.join(__dirname, 'frontend', 'out');
const nextBuildPath = path.join(__dirname, 'frontend', '.next');

if (fs.existsSync(staticOutPath)) {
  // --- MODE A: STATIC EXPORT FRONTEND ---
  console.log(`[AuraPMS] Found static export in: ${staticOutPath}`);
  console.log('[AuraPMS] Serving frontend statically...');

  server.use(express.static(staticOutPath));
  server.get('*', (req, res) => {
    res.sendFile(path.join(staticOutPath, 'index.html'));
  });

  // Start Server
  server.listen(PORT, (err) => {
    if (err) {
      console.error('[AuraPMS] Error starting server:', err);
      process.exit(1);
    }
    console.log(`[AuraPMS] Unified server running on port ${PORT} (Static Frontend + API)`);
    connectDB(); // Connect to MongoDB in the background
  });

} else {
  // Start Server immediately so cPanel's Passenger sees a listening port right away
  let nextReady = false;
  let nextHandler = null;

  server.listen(PORT, (err) => {
    if (err) {
      console.error('[AuraPMS] Error starting server:', err);
      process.exit(1);
    }
    console.log(`[AuraPMS] Unified server running on port ${PORT}. Connecting DB...`);
    connectDB();

    if (fs.existsSync(nextBuildPath) || dev) {
      // --- MODE B: NEXT.JS SSR SERVER ---
      console.log('[AuraPMS] Next.js build or dev environment detected. Initializing Next.js in background...');
      
      try {
        const next = require('next');
        const nextApp = next({ dev, dir: path.join(__dirname, 'frontend') });
        nextHandler = nextApp.getRequestHandler();

        nextApp.prepare()
          .then(() => {
            nextReady = true;
            console.log('[AuraPMS] Next.js is now fully prepared and active.');
          })
          .catch((err) => {
            console.error('[AuraPMS] Failed to prepare Next.js server:', err);
          });
      } catch (err) {
        console.error('[AuraPMS] Error loading Next.js module:', err);
      }
    } else {
      console.log('[AuraPMS] WARNING: No Next.js build folder (.next) found. Running in API-only mode.');
    }
  });

  // Route all remaining web requests to Next.js (or show a friendly loading/status if initializing)
  server.all('*', (req, res) => {
    if (nextHandler && nextReady) {
      return nextHandler(req, res);
    } else if (nextHandler) {
      // Show a nice loading page during startup instead of returning a 503
      res.status(200).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>AuraPMS Starting Up</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f3f4f6; color: #1f2937; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
            .container { max-width: 600px; padding: 2.5rem; background: white; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); text-align: center; }
            h1 { color: #4f46e5; margin-bottom: 1rem; }
            p { line-height: 1.6; color: #4b5563; margin-bottom: 1.5rem; }
            .spinner { border: 4px solid #f3f3f3; border-top: 4px solid #4f46e5; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; margin: 0 auto 1.5rem auto; }
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
          </style>
          <script>
            // Auto-reload the page after 5 seconds to check if Next.js is ready
            setTimeout(() => { window.location.reload(); }, 5000);
          </script>
        </head>
        <body>
          <div class="container">
            <div class="spinner"></div>
            <h1>AuraPMS Starting Up</h1>
            <p>The system is initializing the user interface. Please wait a few seconds, this page will automatically reload.</p>
          </div>
        </body>
        </html>
      `);
    } else {
      // No next server and not ready, fallback page
      res.status(200).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>AuraPMS API Server</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f3f4f6; color: #1f2937; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
            .container { max-width: 600px; padding: 2.5rem; background: white; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); text-align: center; }
            h1 { color: #4f46e5; margin-bottom: 1rem; }
            p { line-height: 1.6; color: #4b5563; margin-bottom: 1.5rem; }
            .badge { display: inline-block; background: #e0e7ff; color: #4338ca; font-weight: bold; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.875rem; margin-bottom: 1.5rem; }
            code { background: #f3f4f6; padding: 0.2rem 0.4rem; border-radius: 4px; font-family: monospace; font-size: 0.9em; color: #b91c1c; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="badge">API ACTIVE</div>
            <h1>AuraPMS Server Online</h1>
            <p>The backend Express API is running successfully. However, the Next.js frontend has not been compiled or uploaded yet.</p>
            <p>To enable the user interface, please compile the frontend by running <code>npm run build</code> inside the <code>frontend/</code> directory, and ensure the <code>.next/</code> folder is uploaded.</p>
          </div>
        </body>
        </html>
      `);
    }
  });
}
