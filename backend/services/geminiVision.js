const { GoogleGenerativeAI } = require('@google/generative-ai');
const { WASTE_ANALYSIS_PROMPT } = require('../prompts/wasteAnalysis');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Analyze waste from a base64 image using Gemini Vision
 */
async function analyzeWasteImage(base64Image, mimeType = 'image/jpeg') {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType,
    },
  };

  const result = await model.generateContent([WASTE_ANALYSIS_PROMPT, imagePart]);
  const response = await result.response;
  const text = response.text();

  // Extract JSON from the response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('AI did not return valid JSON analysis');
  }

  return JSON.parse(jsonMatch[0]);
}

module.exports = { analyzeWasteImage };
