/**
 * CommunityOS AI - AI Decision Intelligence Service
 *
 * This file is the single integration boundary between the UI and AI logic.
 *
 * ─── INTEGRATION MODES ───────────────────────────────────────────────────
 *  MOCK  (current): All functions return simulated data locally. No backend needed.
 *  LIVE  (backend): Call `callBackendAnalyze()` with city data to hit the
 *                   Express + Gemini 2.5 Flash backend at /api/analyze.
 *
 * To switch the AIAssistant chat to the real Gemini backend:
 *   In AIAssistant.jsx, replace `generateAIResponse(text)` with:
 *     `callBackendAnalyze(text, CITY_DATA_SNAPSHOT)`
 * ─────────────────────────────────────────────────────────────────────────
 */

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

/**
 * Calls the real Express + Gemini backend at POST /api/analyze.
 * Drop-in replacement for generateAIResponse() once the backend is running.
 *
 * @param {string} question - The operator's natural language query.
 * @param {Object} cityData - Live city sensor data snapshot.
 * @returns {Promise<Object>} Structured AI analysis from Gemini 2.5 Flash.
 *
 * @example
 * const result = await callBackendAnalyze("What is the hospital risk?", {
 *   weather: "Clear, 28°C",
 *   traffic: "Heavy on Main St",
 *   hospitalCapacity: "92%",
 *   airQuality: "42 AQI",
 *   complaints: ["Pothole on 5th Ave", "Street light outage"]
 * });
 * // result.summary, result.risks[], result.recommendations[], etc.
 */
export async function callBackendAnalyze(question, cityData) {
  const response = await fetch(`${BACKEND_URL}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, cityData }),
  });

  const json = await response.json();

  if (!response.ok || !json.success) {
    throw new Error(json.error || `Backend error: ${response.status}`);
  }

  // Normalize to the same shape as generateAIResponse() for drop-in compatibility
  return {
    text: json.data.summary,
    citations: [`Gemini 2.5 Flash`, `Department: ${json.data.department}`],
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    // Full structured data also available for CommandCenter use
    structured: json.data,
  };
}


// Simulated database of smart community risks & metrics
const CURRENT_METRICS = {
  floodRisk: { value: "14%", status: "Normal", color: "green", label: "Flood Risk" },
  trafficCongestion: { value: "78%", status: "Warning", color: "yellow", label: "Traffic Congestion" },
  hospitalCapacity: { value: "92%", status: "Critical", color: "red", label: "Hospital Capacity" },
  airQuality: { value: "42 AQI", status: "Normal", color: "green", label: "Air Quality" }
};

// AI Recommendation of the Day
export const getAIRecommendationOfTheDay = () => {
  return {
    recommendation: "Redirect non-emergency ambulances from Metropolitan ER to St. Jude Clinical Center and trigger automated traffic signal priority along 5th Avenue corridor.",
    priority: "High",
    confidence: "94%",
    expectedImpact: "Reduces ER wait times by 22 mins, mitigates 5th Ave congestion by 18%, and preserves emergency response readiness."
  };
};

// AI Command Center Action Recommendations
export const getAIRecommendations = () => {
  return [
    {
      id: "rec-001",
      executiveSummary: "Critical overload detected at Metropolitan Hospital Emergency Department. Surge in local influenza cases combined with nearby multi-vehicle collision has pushed bed occupancy to 92%.",
      detectedRisks: "ER response delay exceeding 45 minutes; ambulance offload bottlenecks; secondary gridlock on adjacent corridors.",
      recommendedActions: "Implement dynamic ambulance routing to secondary clinics, activate standby emergency nursing shifts, and extend green light durations on 5th Ave by 15 seconds.",
      assignedDepartment: "Health & Emergency Services",
      priority: "Critical",
      confidence: 0.96
    },
    {
      id: "rec-002",
      executiveSummary: "Severe traffic congestion building on Northbound Main Street corridor (Sector 4). Travel times have increased by 280% over the baseline due to a disabled delivery truck.",
      detectedRisks: "Cascading delays to public transit Line 12; emergency vehicle corridor blockage; localized carbon emission spike (+34%).",
      recommendedActions: "Broadcast automated detour alerts via digital signage; deploy rapid towing service; adjust intersection signal offsets in Sectors 4 and 5.",
      assignedDepartment: "Transit & Traffic Operations",
      priority: "High",
      confidence: 0.89
    },
    {
      id: "rec-003",
      executiveSummary: "Localized PM2.5 concentrations exceeding safety thresholds near Industrial Zone West. Sensors report 152 AQI due to calm wind conditions and industrial exhaust accumulation.",
      detectedRisks: "Respiratory distress warning triggers for vulnerable residents; EPA compliance warning threshold approach.",
      recommendedActions: "Issue high-density zone air advisory; send automated alerts to HVAC systems of schools within 2km to cycle indoor air; request brief load-reduction at Cement Plant B.",
      assignedDepartment: "Environmental Health Board",
      priority: "Medium",
      confidence: 0.85
    },
    {
      id: "rec-004",
      executiveSummary: "Precipitation models indicate a 75% probability of localized flash flooding in Ward 4 drainage basin. Sensor W4-D1 notes water level rise at 5cm/hour.",
      detectedRisks: "Underpass submergence on 12th St Subway terminal; local basement flooding risk; utility junction exposure.",
      recommendedActions: "Pre-deploy automated stormwater pumps in Low Sector 4; dispatch municipal check-team to clear storm drains; issue warning to subway operators.",
      assignedDepartment: "Public Works & Infrastructure",
      priority: "High",
      confidence: 0.91
    }
  ];
};

// AI Assistant Response Simulator
export const generateAIResponse = async (userMessage) => {
  // Simulate network latency (500ms) for realistic UX
  await new Promise(resolve => setTimeout(resolve, 600));

  const query = userMessage.toLowerCase();

  if (query.includes("flood") || query.includes("rain") || query.includes("water")) {
    return {
      text: "Based on Ward 4 telemetry and radar data, localized water accumulation is at 12cm. Drainage outflow is at 84% capacity. Action advised: Pre-deploy storm pumps at 12th St underpass. High confidence (91%) that this will prevent roadway flooding.",
      citations: ["Water Sensor W4-D1", "NOAA Feed #09"],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  if (query.includes("traffic") || query.includes("congest") || query.includes("car") || query.includes("road")) {
    return {
      text: "Northbound Main Street is experiencing a 78% traffic density surge. Delay is estimated at 18 minutes. I recommend broadcasting a rerouting alert via SMS/Navigation networks and extending the Green Phase at Intersection 4 by 12 seconds.",
      citations: ["Sector 4 Camera Feed", "Transit API"],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  if (query.includes("hospital") || query.includes("capac") || query.includes("bed") || query.includes("health")) {
    return {
      text: "Metropolitan ER capacity has reached 92%. Standby triage personnel should be activated. Recommend rerouting non-critical admissions to St. Jude Urgent Care clinic to free up critical emergency bays.",
      citations: ["Hospital Telemetry Node H1", "Standby Nurse Roster"],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  if (query.includes("air") || query.includes("quality") || query.includes("aqi") || query.includes("pollution")) {
    return {
      text: "Air Quality Index (AQI) in Sector 7 is currently 42 (Good), but Industrial Zone West is spiking at 152 AQI (Unhealthy). Automated advisories are ready for dissemination to nearby schools and public buildings.",
      citations: ["EPA Sensor Station 12", "Zone West telemetry"],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  if (query.includes("status") || query.includes("summary") || query.includes("overview")) {
    return {
      text: "Community Status Overview: 2 active warnings (Traffic Main St, Hospital ER Capacity). Environmental and flood metrics remain within nominal bands. AI recommends immediate signal timing optimization and ER ambulance diversion.",
      citations: ["System Telemetry Summary"],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  // Default response
  return {
    text: "I am monitoring the community sensor network. Currently, I detect a Traffic Alert (Main St Corridor) and a Capacity Warning (Metropolitan ER). How can I assist you with mitigation or dispatch operations?",
    citations: ["System Telemetry Summary"],
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
};
