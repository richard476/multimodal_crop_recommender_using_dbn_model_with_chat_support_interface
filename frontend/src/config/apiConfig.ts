/**
 * Frontend API Configuration
 * This file centralizes all API endpoints and keys for the frontend application
 */

// Backend API Base URL
export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000/api";

// API Key Configuration
export const API_KEYS = {
  GEMINI: import.meta.env.VITE_GEMINI_API_KEY || "",
  OPENWEATHER: import.meta.env.VITE_OPENWEATHER_API_KEY || "",
  WEATHER_API: import.meta.env.VITE_WEATHER_API_KEY || "",
  GOOGLE_MAPS: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "",
  SENTINEL_HUB: import.meta.env.VITE_SENTINEL_HUB_API_KEY || "",
  PLANT_ID: import.meta.env.VITE_PLANT_ID_API_KEY || "",
};

// API Endpoints
export const API_ENDPOINTS = {
  // Prediction endpoints
  PREDICT_CROP: `${API_BASE}/predict/crop`,
  PREDICT_PEST: `${API_BASE}/predict/pest`,
  
  // Chat endpoint
  CHAT: `${API_BASE}/chat`,
  
  // Health & Status
  HEALTH: `${API_BASE}/health`,
  
  // Weather endpoints
  WEATHER: `${API_BASE}/weather`,
  WEATHER_FORECAST: `${API_BASE}/weather-forecast`,
};

// Validation function to check if APIs are properly configured
export function validateApiConfiguration(): {
  backend: boolean;
  gemini: boolean;
  weather: boolean;
} {
  return {
    backend: !!API_BASE,
    gemini: !!API_KEYS.GEMINI,
    weather: !!API_KEYS.OPENWEATHER || !!API_KEYS.WEATHER_API,
  };
}

// Log configuration status
export function logApiConfiguration(): void {
  const config = validateApiConfiguration();
  console.log("🔧 Frontend API Configuration:");
  console.log(`  Backend API: ${config.backend ? "✅" : "⚠️"} ${API_BASE}`);
  console.log(`  Gemini API: ${config.gemini ? "✅ Configured" : "⚠️ Not configured"}`);
  console.log(`  Weather API: ${config.weather ? "✅ Configured" : "⚠️ Not configured"}`);
}
