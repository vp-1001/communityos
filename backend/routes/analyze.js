/**
 * CommunityOS AI — Analyze Route
 *
 * POST /api/analyze
 *
 * Accepts a city data snapshot and operator question,
 * delegates to Gemini service, and returns structured JSON.
 */

import { Router } from 'express';
import { analyzeCity } from '../services/geminiService.js';

const router = Router();

/**
 * Validates the incoming request body.
 * @param {Object} body - Express req.body
 * @returns {{ valid: boolean, error?: string }}
 */
function validateRequest(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const { question, cityData } = body;

  if (!question || typeof question !== 'string' || question.trim() === '') {
    return { valid: false, error: '"question" is required and must be a non-empty string.' };
  }

  if (!cityData || typeof cityData !== 'object' || Array.isArray(cityData)) {
    return { valid: false, error: '"cityData" is required and must be an object.' };
  }

  if (question.trim().length > 1000) {
    return { valid: false, error: '"question" must not exceed 1000 characters.' };
  }

  return { valid: true };
}

/**
 * POST /api/analyze
 *
 * Request body:
 * {
 *   "question": "string",
 *   "cityData": {
 *     "weather": "string",
 *     "traffic": "string",
 *     "hospitalCapacity": "string",
 *     "airQuality": "string",
 *     "complaints": "string | string[]"
 *   }
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "summary": "...",
 *     "risks": [],
 *     "recommendations": [],
 *     "priority": "...",
 *     "department": "...",
 *     "confidence": "...",
 *     "expectedImpact": "..."
 *   }
 * }
 */
router.post('/', async (req, res) => {
  // 1. Validate input
  const { valid, error } = validateRequest(req.body);
  if (!valid) {
    return res.status(400).json({
      success: false,
      error,
    });
  }

  const { question, cityData } = req.body;

  try {
    // 2. Delegate to Gemini service
    const analysis = await analyzeCity(question.trim(), cityData);

    // 3. Return structured success response
    return res.status(200).json({
      success: true,
      data: analysis,
    });
  } catch (err) {
    console.error('[/api/analyze] Gemini analysis error:', err.message);

    // Distinguish API key / quota errors from generic failures
    if (err.message?.includes('API_KEY') || err.message?.includes('401')) {
      return res.status(401).json({
        success: false,
        error: 'Invalid or missing Gemini API key. Check your GEMINI_API_KEY environment variable.',
      });
    }

    if (err.message?.includes('429') || err.message?.includes('RESOURCE_EXHAUSTED')) {
      return res.status(429).json({
        success: false,
        error: 'Gemini API quota exceeded. Please wait and try again.',
      });
    }

    if (err.message?.includes('parse') || err.message?.includes('JSON')) {
      return res.status(502).json({
        success: false,
        error: 'AI returned an unexpected response format. Please retry.',
      });
    }

    return res.status(500).json({
      success: false,
      error: 'Internal server error during AI analysis. Please try again.',
    });
  }
});

export default router;
