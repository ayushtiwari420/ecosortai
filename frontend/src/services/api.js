// API service layer for EcoSort AI
const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Analyze a waste image via backend Gemini Vision API
 * @param {string} base64Image - Base64 encoded image with data URL prefix
 * @param {string} mimeType - Image MIME type
 */
export async function analyzeWaste(base64Image, mimeType = 'image/jpeg') {
  const response = await fetch(`${API_BASE}/scan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: base64Image, mimeType }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(err.message || 'Failed to analyze image');
  }

  const data = await response.json();
  return data.data;
}

/**
 * Send chat messages to Gemini chat API
 * @param {Array} messages - Array of {role, content} objects
 */
export async function sendChat(messages) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(err.message || 'Chat request failed');
  }

  const data = await response.json();
  return data.reply;
}

/**
 * Fetch scan history
 */
export async function fetchHistory() {
  const response = await fetch(`${API_BASE}/history`);
  if (!response.ok) throw new Error('Failed to fetch history');
  const data = await response.json();
  return data.data;
}

/**
 * Fetch history statistics
 */
export async function fetchStats() {
  const response = await fetch(`${API_BASE}/history/stats`);
  if (!response.ok) throw new Error('Failed to fetch stats');
  const data = await response.json();
  return data.data;
}
