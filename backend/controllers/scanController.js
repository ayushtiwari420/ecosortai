const { analyzeWasteImage } = require('../services/geminiVision');
const { addScan } = require('../utils/historyStore');

/**
 * POST /scan
 * Accepts base64 image or multipart form data
 */
async function scanWaste(req, res) {
  try {
    const { image, mimeType } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'Image data is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: 'Gemini API key not configured on server' });
    }

    // Strip data URL prefix if present
    const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
    const imageMime = mimeType || 'image/jpeg';

    const analysis = await analyzeWasteImage(base64Data, imageMime);

    // Persist to in-memory history
    addScan(analysis);

    res.json({ success: true, data: analysis });
  } catch (error) {
    console.error('Scan error:', error.message);
    res.status(500).json({
      error: 'Failed to analyze image',
      message: error.message,
    });
  }
}

module.exports = { scanWaste };
