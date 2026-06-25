import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiSendPlaneLine, RiLeafLine, RiDeleteBinLine, RiChatSmile2Line,
  RiUser3Line, RiLightbulbLine,
} from 'react-icons/ri';
import { sendChat } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Disclaimer from '../components/Disclaimer';
import { FadeIn } from '../components/AnimatedComponents';

// ─── Suggested Questions ──────────────────────────────────────────────────────
const SUGGESTIONS = [
  { text: 'Can pizza boxes be recycled?', icon: '🍕' },
  { text: 'How should I dispose of batteries?', icon: '🔋' },
  { text: 'Can I recycle milk cartons?', icon: '🥛' },
  { text: "Difference between biodegradable and compostable?", icon: '🌱' },
  { text: 'How to reduce plastic waste at home?', icon: '🏠' },
  { text: 'What is e-waste and why is it dangerous?', icon: '💻' },
];

// ─── Message Bubble ───────────────────────────────────────────────────────────
function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  // Convert markdown-like text to HTML
  const formatContent = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code>$1</code>')
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
      .split('\n\n')
      .map(p => p.trim())
      .filter(Boolean)
      .map(p => p.startsWith('<') ? p : `<p>${p}</p>`)
      .join('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="w-8 h-8 bg-green-500/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
          <RiLeafLine className="text-green-400 text-sm" />
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed ${
          isUser
            ? 'bg-green-600/25 text-gray-200 border border-green-500/20 rounded-tr-sm'
            : 'glass border border-white/8 text-gray-200 rounded-tl-sm'
        }`}
      >
        {isUser ? (
          <p>{message.content}</p>
        ) : (
          <div
            className="chat-prose"
            dangerouslySetInnerHTML={{ __html: formatContent(message.content) }}
          />
        )}
        <p className="text-xs text-gray-600 mt-1.5">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
      {isUser && (
        <div className="w-8 h-8 bg-blue-500/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
          <RiUser3Line className="text-blue-400 text-sm" />
        </div>
      )}
    </motion.div>
  );
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex gap-3 justify-start"
    >
      <div className="w-8 h-8 bg-green-500/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
        <RiLeafLine className="text-green-400 text-sm" />
      </div>
      <div className="glass border border-white/8 rounded-2xl rounded-tl-sm px-5 py-4">
        <div className="flex gap-1.5">
          {[0, 0.2, 0.4].map((delay) => (
            <motion.div
              key={delay}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.6, delay, repeat: Infinity }}
              className="w-2 h-2 bg-green-400 rounded-full"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Chat Page ────────────────────────────────────────────────────────────────
export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm EcoSort AI 🌿 — your personal sustainability assistant. Ask me anything about waste management, recycling, composting, or eco-friendly living. How can I help you today?",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const content = (text || input).trim();
    if (!content) return;

    const userMsg = { role: 'user', content, timestamp: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const allMessages = [...messages, userMsg].map(({ role, content }) => ({ role, content }));
      const reply = await sendChat(allMessages);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: reply, timestamp: Date.now() },
      ]);
    } catch (err) {
      setError(err.message || 'Failed to send message');
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: "Chat cleared! I'm ready for new questions. What would you like to know about sustainable waste management?",
      timestamp: Date.now(),
    }]);
  };

  return (
    <div className="min-h-screen pt-20 flex flex-col max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <FadeIn>
        <div className="py-6 flex items-center justify-between">
          <div>
            <div className="section-tag mb-2"><RiChatSmile2Line /> AI Chat Assistant</div>
            <h1 className="text-3xl font-black text-white">Chat with <span className="text-gradient">EcoSort AI</span></h1>
            <p className="text-gray-500 text-sm mt-1">Ask anything about waste, recycling, and sustainability</p>
          </div>
          <button
            onClick={clearChat}
            className="p-2.5 rounded-xl glass border border-white/8 text-gray-500 hover:text-red-400 hover:border-red-500/30 transition-all"
            title="Clear chat"
          >
            <RiDeleteBinLine className="text-lg" />
          </button>
        </div>
      </FadeIn>

      {/* Suggested Questions */}
      {messages.length <= 1 && (
        <FadeIn delay={0.2}>
          <div className="mb-5">
            <p className="text-gray-500 text-xs mb-3 flex items-center gap-1.5">
              <RiLightbulbLine className="text-yellow-400" /> Suggested questions
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SUGGESTIONS.map(({ text, icon }) => (
                <button
                  key={text}
                  onClick={() => sendMessage(text)}
                  className="text-left p-3 glass rounded-xl border border-white/5 hover:border-green-500/30 hover:bg-green-500/5 transition-all group"
                >
                  <span className="text-base mr-1.5">{icon}</span>
                  <span className="text-gray-400 text-xs group-hover:text-gray-200 transition-colors">{text}</span>
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      )}

      {/* Messages */}
      <div className="flex-1 glass rounded-2xl border border-white/8 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-5 space-y-4 min-h-[400px] max-h-[520px]">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <MessageBubble key={i} message={msg} />
            ))}
            {loading && <TypingIndicator key="typing" />}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Error */}
        {error && (
          <div className="mx-4 mb-3 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs">
            {error} — Please check your API key or try again.
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-white/5 p-4">
          <div className="flex items-end gap-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about recycling, waste disposal, sustainability..."
              rows={1}
              className="flex-1 input-field resize-none text-sm py-3 min-h-[48px] max-h-[120px]"
              style={{ height: 'auto' }}
              onInput={(e) => {
                e.target.style.height = 'auto';
                e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-900/30 disabled:opacity-40 disabled:cursor-not-allowed hover:from-green-400 hover:to-green-500 transition-all flex-shrink-0"
            >
              {loading ? <LoadingSpinner message="" size="sm" /> : <RiSendPlaneLine className="text-lg" />}
            </motion.button>
          </div>
          <p className="text-gray-700 text-xs mt-2 text-center">Press Enter to send · Shift+Enter for new line</p>
        </div>
      </div>

      <div className="mt-5 mb-8">
        <Disclaimer />
      </div>
    </div>
  );
}
