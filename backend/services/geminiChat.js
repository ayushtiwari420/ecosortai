const { GoogleGenerativeAI } = require('@google/generative-ai');
const { CHAT_SYSTEM_PROMPT } = require('../prompts/wasteAnalysis');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Send a chat message to Gemini and get a response
 * systemInstruction must be a Content object: { parts: [{ text }] }
 */
async function sendChatMessage(messages) {
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    systemInstruction: { parts: [{ text: CHAT_SYSTEM_PROMPT }] },
  });

  // Build history from all messages except the last (the new outgoing message).
  // Gemini requires history to start with a 'user' turn — drop any leading
  // assistant/model messages (e.g. the initial greeting shown in the UI).
  const rawHistory = messages.slice(0, -1).map((msg) => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }],
  }));

  // Drop leading model turns so history always starts with 'user'
  let startIdx = 0;
  while (startIdx < rawHistory.length && rawHistory[startIdx].role !== 'user') {
    startIdx++;
  }
  const history = rawHistory.slice(startIdx);

  const chat = model.startChat({ history });

  const lastMessage = messages[messages.length - 1];
  const result = await chat.sendMessage(lastMessage.content);
  const response = await result.response;
  return response.text();
}

module.exports = { sendChatMessage };
