/**
 * CommunityOS AI — Express Backend Server
 *
 * Entry point. Configures middleware, mounts routes,
 * and starts the HTTP server.
 */

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import analyzeRouter from './routes/analyze.js';
console.log("API Key:", process.env.GEMINI_API_KEY);

// ── Startup Validation ─────────────────────────────────────────────────────
if (!process.env.GEMINI_API_KEY) {
  console.error(
    '\n❌  GEMINI_API_KEY is not set.\n' +
    '    Copy .env.example to .env and add your API key.\n' +
    '    Get one at: https://aistudio.google.com/apikey\n'
  );
  process.exit(1);
}

// ── App Setup ──────────────────────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

// ── Middleware ─────────────────────────────────────────────────────────────

// CORS — allow requests from the Vite frontend dev server
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174"
    ],
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Parse incoming JSON bodies (limit prevents abuse)
app.use(express.json({ limit: '16kb' }));

// Request logger (lightweight, no extra library needed)
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ── Routes ─────────────────────────────────────────────────────────────────

// Health check — useful for uptime monitoring / Docker healthchecks
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'CommunityOS AI Backend',
    model: 'gemini-2.5-flash',
    timestamp: new Date().toISOString(),
  });
});

// Main AI analysis endpoint
app.use('/api/analyze', analyzeRouter);

// ── 404 Handler ────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found. Available: POST /api/analyze, GET /health',
  });
});

// ── Global Error Handler ───────────────────────────────────────────────────
// Catches any errors not handled in route-level try/catch blocks
app.use((err, _req, res, _next) => {
  console.error('[Unhandled Error]', err.message);
  res.status(500).json({
    success: false,
    error: 'An unexpected server error occurred.',
  });
});

// ── Start Server ───────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('\n🟢  CommunityOS AI Backend is running');
  console.log(`    ➜  Local:    http://localhost:${PORT}`);
  console.log(`    ➜  Health:   http://localhost:${PORT}/health`);
  console.log(`    ➜  Analyze:  POST http://localhost:${PORT}/api/analyze`);
  console.log(`    ➜  CORS:     ${FRONTEND_ORIGIN}\n`);
});
