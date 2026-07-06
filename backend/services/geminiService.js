/**
 * CommunityOS AI — Gemini Service
 *
 * Encapsulates all Google Gemini API interactions.
 * This is the ONLY file that needs to change when switching models,
 * prompt strategies, or AI providers.
 *
 * Resilience features:
 *  - responseMimeType: "application/json" forces structured output
 *  - JSON parse failure → automatic single retry with fresh call
 *  - 503 / UNAVAILABLE → exponential backoff: 1s → 2s → 4s (max 3 attempts)
 *  - All failure paths return a guaranteed safe fallback object
 */

import { GoogleGenAI } from '@google/genai';

// ── Client ────────────────────────────────────────────────────────────────
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL = 'gemini-2.5-flash';

// ── Safe Fallback ─────────────────────────────────────────────────────────
const FALLBACK_RESPONSE = Object.freeze({
  summary: 'AI analysis is temporarily unavailable.',
  risks: [],
  recommendations: ['Retry analysis'],
  department: 'Operations',
  priority: 'Medium',
  confidence: '0%',
  expectedImpact: 'Unknown',
});

// ── Retry Config ──────────────────────────────────────────────────────────
const RETRY_DELAYS_MS = [1000, 2000, 4000]; // exponential backoff steps
const MAX_ATTEMPTS = 3;

// ── Prompts ───────────────────────────────────────────────────────────────
function buildSystemPrompt() {
  return `You are CommunityOS Decision Intelligence, an advanced AI system deployed by a Smart City Operations Center.

Your role is to analyze real-time city sensor data and citizen inputs, then produce structured, actionable intelligence reports for city operators.

You think like a seasoned urban crisis manager combined with a data scientist. Your decisions must be:
- Evidence-based: grounded in the data provided
- Prioritized: most critical risks surfaced first
- Actionable: recommendations must be specific and immediately executable
- Departmental: always assign a clear responsible department

You MUST respond with a single valid JSON object matching the required schema exactly.`;
}

function buildAnalysisPrompt(question, cityData) {
  return `
OPERATOR QUERY: "${question}"

REAL-TIME CITY SENSOR DATA:
- Weather Conditions: ${cityData.weather ?? 'Not reported'}
- Traffic Status: ${cityData.traffic ?? 'Not reported'}
- Hospital ER Capacity: ${cityData.hospitalCapacity ?? 'Not reported'}
- Air Quality Index: ${cityData.airQuality ?? 'Not reported'}
- Active Citizen Complaints: ${Array.isArray(cityData.complaints)
      ? cityData.complaints.join('; ')
      : cityData.complaints ?? 'None reported'
    }

TASK:
Analyze the data above in the context of the operator query.
Return a JSON object with EXACTLY these fields:

{
  "summary": "2-3 sentence executive summary of the current city situation",
  "risks": ["Specific risk #1", "Specific risk #2"],
  "recommendations": ["Action #1", "Action #2", "Action #3"],
  "priority": "Critical | High | Medium | Low",
  "department": "Primary responsible department",
  "confidence": "Percentage string e.g. 91%",
  "expectedImpact": "Concise expected outcome of taking recommended actions"
}
`.trim();
}

// ── Helpers ───────────────────────────────────────────────────────────────

/** Sleep for `ms` milliseconds. */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Returns true if the error looks like a transient 503 / UNAVAILABLE
 * that is safe to retry.
 */
function isRetryableError(err) {
  const msg = err?.message?.toLowerCase() ?? '';
  const status = err?.status ?? err?.code ?? 0;
  return (
    msg.includes('503') ||
    msg.includes('unavailable') ||
    msg.includes('service unavailable') ||
    msg.includes('overloaded') ||
    status === 503
  );
}

/**
 * Strips markdown code fences that the model may accidentally emit
 * even when responseMimeType is set.
 */
function stripFences(raw) {
  return raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
}

/**
 * Validates that the parsed object contains all required schema fields
 * and fills missing fields from the fallback to guarantee a complete object.
 */
function sanitize(parsed) {
  return {
    summary: typeof parsed.summary === 'string' ? parsed.summary : FALLBACK_RESPONSE.summary,
    risks: Array.isArray(parsed.risks) ? parsed.risks : [],
    recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : ['Retry analysis'],
    department: typeof parsed.department === 'string' ? parsed.department : FALLBACK_RESPONSE.department,
    priority: typeof parsed.priority === 'string' ? parsed.priority : FALLBACK_RESPONSE.priority,
    confidence: typeof parsed.confidence === 'string' ? parsed.confidence : FALLBACK_RESPONSE.confidence,
    expectedImpact: typeof parsed.expectedImpact === 'string' ? parsed.expectedImpact : FALLBACK_RESPONSE.expectedImpact,
  };
}

// ── Core API Call ─────────────────────────────────────────────────────────

/**
 * Makes a single call to Gemini and returns the raw response text.
 * Throws on API errors — the caller handles retries.
 */
async function callGemini(question, cityData) {
  const response = await ai.models.generateContent({
    model: MODEL,
    config: {
      systemInstruction: buildSystemPrompt(),
      // Force structured JSON output — Gemini will not wrap in markdown
      responseMimeType: 'application/json',
      temperature: 0.3,
      maxOutputTokens: 4096,
    },
    contents: buildAnalysisPrompt(question, cityData),
  });

  const raw = response.text;

  if (!raw || raw.trim() === '') {
    throw new Error('Gemini returned an empty response.');
  }

  return raw;
}

// ── JSON Parse (with one automatic retry) ─────────────────────────────────

/**
 * Attempts to parse `raw` as JSON.
 * If it fails, fires one fresh Gemini call and tries again.
 * If that also fails, returns the safe fallback.
 *
 * @param {string} raw        - Initial raw text from Gemini.
 * @param {string} question   - Original question (for retry call).
 * @param {Object} cityData   - Original city data (for retry call).
 * @returns {Object}          - Sanitized response object.
 */
async function parseWithRetry(raw, question, cityData) {
  // Attempt 1: parse the result we already have
  try {
    const parsed = JSON.parse(stripFences(raw));
    return sanitize(parsed);
  } catch (firstErr) {
    console.warn('[geminiService] JSON parse failed on first attempt:', firstErr.message);
  }

  // Attempt 2: one fresh Gemini call, then parse again
  console.info('[geminiService] Retrying Gemini call for valid JSON...');
  try {
    const retryRaw = await callGemini(question, cityData);
    const parsed = JSON.parse(stripFences(retryRaw));
    return sanitize(parsed);
  } catch (secondErr) {
    console.error('[geminiService] JSON parse failed on retry:', secondErr.message);
    return { ...FALLBACK_RESPONSE };
  }
}

// ── Exponential Backoff Wrapper ───────────────────────────────────────────

/**
 * Calls `callGemini` with exponential backoff on 503 / UNAVAILABLE errors.
 * Returns the raw text string on success, throws on non-retryable errors.
 *
 * @param {string} question
 * @param {Object} cityData
 * @returns {Promise<string>} Raw Gemini response text.
 */
async function callGeminiWithBackoff(question, cityData) {
  let lastError;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    try {
      return await callGemini(question, cityData);
    } catch (err) {
      lastError = err;

      if (isRetryableError(err) && attempt < MAX_ATTEMPTS - 1) {
        const delay = RETRY_DELAYS_MS[attempt];
        console.warn(
          `[geminiService] Attempt ${attempt + 1}/${MAX_ATTEMPTS} failed with 503. ` +
          `Retrying in ${delay / 1000}s...`
        );
        await sleep(delay);
        continue;
      }

      // Non-retryable error — stop immediately
      throw err;
    }
  }

  // All retries exhausted
  throw lastError;
}

// ── Public API ────────────────────────────────────────────────────────────

/**
 * Main exported function — runs a city data analysis through Gemini 2.5 Flash.
 * NEVER throws. All error paths return a safe, complete response object.
 *
 * @param {string} question - The operator's natural language query.
 * @param {Object} cityData - Snapshot of real-time city sensor data.
 * @returns {Promise<Object>} Structured AI analysis response.
 */
export async function analyzeCity(question, cityData) {
  let raw;

  try {
    // Phase 1: call Gemini with exponential backoff on 503s
    raw = await callGeminiWithBackoff(question, cityData);
  } catch (err) {
    // All retries exhausted or non-retryable error
    console.error('[geminiService] All Gemini attempts failed:', err.message);
    return { ...FALLBACK_RESPONSE };
  }

  // Phase 2: parse JSON with one automatic retry on parse failure
  return await parseWithRetry(raw, question, cityData);
}
