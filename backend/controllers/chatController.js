const { sendChatMessage } = require('../services/geminiChat');

/**
 * POST /chat
 * Accepts array of messages and returns AI response
 */
async function chat(req, res) {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: 'Gemini API key not configured on server' });
    }

    const reply = await sendChatMessage(messages);
    res.json({ success: true, reply });
  } catch (error) {
    console.error('Chat error:', error.message);
    res.status(500).json({
      error: 'Chat request failed',
      message: error.message,
    });
  }
}

module.exports = { chat };
