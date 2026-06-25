import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMailLine, RiSendPlaneLine, RiCheckboxCircleLine, RiMapPinLine, RiChatSmile2Line } from 'react-icons/ri';
import { FadeIn, SlideIn } from '../components/AnimatedComponents';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <FadeIn>
        <div className="text-center mb-14">
          <div className="section-tag mx-auto mb-4"><RiMailLine /> Get in Touch</div>
          <h1 className="text-5xl font-black text-white mb-4">
            Let's Talk <span className="text-gradient">Sustainability</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Have questions, feedback, or partnership ideas? We'd love to hear from you.
          </p>
        </div>
      </FadeIn>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Contact Info */}
        <SlideIn direction="left" delay={0.1} className="md:col-span-2">
          <div className="space-y-4 h-full">
            {[
              { icon: RiMailLine, title: 'Email Us', value: 'hello@ecosortai.com', color: 'text-blue-400', bg: 'bg-blue-500/10' },
              { icon: RiChatSmile2Line, title: 'AI Chat', value: 'Try our built-in AI assistant for instant answers', color: 'text-green-400', bg: 'bg-green-500/10' },
              { icon: RiMapPinLine, title: 'Project', value: 'Built for global sustainable development', color: 'text-purple-400', bg: 'bg-purple-500/10' },
            ].map(({ icon: Icon, title, value, color, bg }) => (
              <div key={title} className="glass rounded-2xl p-6 border border-white/5">
                <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`${color} text-xl`} />
                </div>
                <h3 className="text-white font-bold mb-1">{title}</h3>
                <p className="text-gray-500 text-sm">{value}</p>
              </div>
            ))}

            {/* SDG Badge */}
            <div className="glass rounded-2xl p-6 border border-green-500/15 bg-green-500/3">
              <p className="text-gray-500 text-xs mb-2 uppercase tracking-wider">Our Mission</p>
              <p className="text-gray-300 text-sm leading-relaxed">
                EcoSort AI is a free, open initiative supporting UN SDG 12 — Responsible Consumption and Production.
              </p>
            </div>
          </div>
        </SlideIn>

        {/* Form */}
        <SlideIn direction="right" delay={0.15} className="md:col-span-3">
          <div className="glass rounded-3xl p-8 border border-white/8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                    className="w-16 h-16 bg-green-500/15 rounded-full flex items-center justify-center"
                  >
                    <RiCheckboxCircleLine className="text-green-400 text-3xl" />
                  </motion.div>
                  <h3 className="text-2xl font-black text-white">Message Sent!</h3>
                  <p className="text-gray-400 max-w-sm">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="btn-secondary mt-2"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-black text-white mb-6">Send a Message</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-500 text-xs mb-1.5 block">Your Name</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Jane Doe"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="text-gray-500 text-xs mb-1.5 block">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="jane@example.com"
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs mb-1.5 block">Subject</label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="Partnership, Feedback, Question..."
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs mb-1.5 block">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us more about your project, question, or idea..."
                      className="input-field resize-none"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center py-4 text-base"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <RiSendPlaneLine className="text-xl" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </SlideIn>
      </div>
    </div>
  );
}
