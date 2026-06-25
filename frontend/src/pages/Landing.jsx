import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RiScanLine, RiChatSmile2Line, RiLeafLine, RiArrowRightLine,
  RiRecycleLine, RiShieldLine, RiGlobalLine, RiFlashlightLine,
  RiUploadCloud2Line, RiMagicLine, RiCheckboxCircleLine,
} from 'react-icons/ri';
import { FadeIn, SlideIn, StaggerContainer, ScaleIn } from '../components/AnimatedComponents';

// ─── Hero Section ─────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid pt-16">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/8 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-600/6 rounded-full blur-3xl animate-blob pointer-events-none" style={{ animationDelay: '4s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
        <FadeIn delay={0}>
          <div className="section-tag mb-6">
            <RiLeafLine /> AI-Powered • SDG 12 • Gemini Vision
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
            <span className="text-white">Smart Waste</span>
            <br />
            <span className="text-gradient">Segregation</span>
            <br />
            <span className="text-white">Powered by AI</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Snap a photo of any waste item. EcoSort AI instantly identifies it and tells you
            exactly how to dispose of it — reducing landfill waste, one scan at a time.
          </p>
        </FadeIn>

        <FadeIn delay={0.45}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/scanner" className="btn-primary text-base px-8 py-4">
              <RiScanLine className="text-xl" />
              Start Scanning Free
              <RiArrowRightLine />
            </Link>
            <Link to="/chat" className="btn-secondary text-base px-8 py-4">
              <RiChatSmile2Line className="text-xl" />
              Ask the AI
            </Link>
          </div>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={0.6}>
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {[
              { value: '10+', label: 'Waste Categories' },
              { value: '98%', label: 'AI Accuracy' },
              { value: 'Free', label: 'Always Free' },
            ].map(({ value, label }) => (
              <div key={label} className="glass rounded-2xl p-4">
                <p className="text-2xl font-black text-gradient">{value}</p>
                <p className="text-gray-500 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Problem Statement ────────────────────────────────────────────────────────
function Problem() {
  const stats = [
    { number: '91%', text: 'of plastic is never recycled', color: 'text-red-400' },
    { number: '1M+', text: 'plastic bottles bought every minute', color: 'text-orange-400' },
    { number: '8M', text: 'tons of plastic enter oceans yearly', color: 'text-blue-400' },
    { number: '1.3B', text: 'tons of food wasted globally each year', color: 'text-amber-400' },
  ];

  return (
    <section className="py-24 bg-[#0d1117] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="section-tag mb-4">The Problem</div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Most Waste Ends Up in the{' '}
              <span className="text-gradient">Wrong Place</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Improper waste disposal is one of the leading causes of environmental degradation.
              People simply don't know how to sort their waste correctly.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map(({ number, text, color }, i) => (
            <FadeIn key={number} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 text-center card-hover">
                <p className={`text-4xl font-black mb-2 ${color}`}>{number}</p>
                <p className="text-gray-400 text-sm">{text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features Section ─────────────────────────────────────────────────────────
function Features() {
  const features = [
    {
      icon: RiScanLine,
      title: 'Instant Image Analysis',
      desc: 'Upload or snap a photo. Gemini Vision AI identifies any waste item in under 3 seconds.',
      color: 'text-green-400',
      bg: 'bg-green-500/10',
    },
    {
      icon: RiRecycleLine,
      title: 'Smart Categorization',
      desc: 'Categorizes into 10 waste types: Organic, Plastic, Metal, Glass, E-Waste, Hazardous, and more.',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      icon: RiChatSmile2Line,
      title: 'AI Chat Assistant',
      desc: 'Ask any recycling question in natural language. Get expert answers powered by Gemini.',
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
    },
    {
      icon: RiFlashlightLine,
      title: 'Disposal Instructions',
      desc: 'Get specific, actionable bin instructions, recycling tips, and reuse suggestions.',
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
    },
    {
      icon: RiShieldLine,
      title: 'Hazard Detection',
      desc: 'Flags hazardous and medical waste with proper safety disposal protocols.',
      color: 'text-red-400',
      bg: 'bg-red-500/10',
    },
    {
      icon: RiGlobalLine,
      title: 'Environmental Impact',
      desc: 'Track your carbon savings, decomposition time, and environmental impact score.',
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="section-tag mb-4"><RiMagicLine /> Features</div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Everything You Need to <span className="text-gradient">Sort Responsibly</span>
            </h2>
          </div>
        </FadeIn>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc, color, bg }, i) => (
            <FadeIn key={title} delay={i * 0.08}>
              <div className="glass rounded-2xl p-6 card-hover border border-white/5">
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`${color} text-2xl`} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { icon: RiUploadCloud2Line, step: '01', title: 'Upload or Capture', desc: 'Take a photo of any waste item or upload from your gallery. Drag and drop also works.' },
    { icon: RiMagicLine, step: '02', title: 'AI Analysis', desc: 'Gemini Vision analyzes the image, identifies the material, category, and environmental impact.' },
    { icon: RiCheckboxCircleLine, step: '03', title: 'Get Results', desc: 'Receive complete disposal instructions, recycling tips, eco score, and interesting facts.' },
  ];

  return (
    <section className="py-24 bg-[#0a0f14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="section-tag mb-4">How It Works</div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              3 Steps to <span className="text-gradient">Sort Right</span>
            </h2>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map(({ icon: Icon, step, title, desc }, i) => (
            <FadeIn key={step} delay={i * 0.15}>
              <div className="relative">
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-green-500/30 to-transparent z-10" style={{ width: 'calc(100% - 2rem)', left: '50%' }} />
                )}
                <div className="glass rounded-2xl p-8 text-center card-hover border border-white/5">
                  <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5 relative">
                    <Icon className="text-green-400 text-3xl" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <div className="text-green-500/30 text-6xl font-black absolute top-4 right-6 pointer-events-none select-none">{step}</div>
                  <h3 className="text-white font-bold text-xl mb-3">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SDG Section ──────────────────────────────────────────────────────────────
function SDGSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-8 sm:p-12 border border-green-500/10 glow-green relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <FadeIn>
              <div className="section-tag mb-5"><RiGlobalLine /> UN SDG 12</div>
              <h2 className="text-4xl font-black text-white mb-4">
                Responsible Consumption<br />& <span className="text-gradient">Production</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                EcoSort AI directly supports UN Sustainable Development Goal 12 by making waste management
                accessible, intelligent, and educational for everyone — at zero cost.
              </p>
              <Link to="/sdg" className="btn-primary">
                Learn About SDG 12 <RiArrowRightLine />
              </Link>
            </FadeIn>
            <SlideIn direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🎯', title: 'SDG 12.5', desc: 'Substantially reduce waste generation' },
                  { icon: '♻️', title: 'SDG 12.4', desc: 'Sound management of chemicals and waste' },
                  { icon: '📚', title: 'SDG 12.8', desc: 'Sustainable development awareness' },
                  { icon: '🌍', title: 'SDG 13', desc: 'Climate action alignment' },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="bg-white/3 rounded-xl p-4 border border-white/5">
                    <div className="text-2xl mb-2">{icon}</div>
                    <p className="text-white text-sm font-semibold mb-1">{title}</p>
                    <p className="text-gray-500 text-xs">{desc}</p>
                  </div>
                ))}
              </div>
            </SlideIn>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ─────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScaleIn>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-emerald-500/5 to-green-500/10 rounded-3xl blur-xl" />
            <div className="relative glass rounded-3xl p-12 border border-green-500/15">
              <div className="w-16 h-16 bg-green-500/15 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <RiLeafLine className="text-green-400 text-3xl" />
              </div>
              <h2 className="text-4xl font-black text-white mb-4">
                Start Sorting Smarter <span className="text-gradient">Today</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Join thousands making a difference. Scan your first item — it's completely free.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/scanner" className="btn-primary text-base px-8 py-4">
                  <RiScanLine className="text-xl" />
                  Scan Your First Item
                </Link>
                <Link to="/chat" className="btn-secondary text-base px-8 py-4">
                  <RiChatSmile2Line className="text-xl" />
                  Chat with AI
                </Link>
              </div>
            </div>
          </div>
        </ScaleIn>
      </div>
    </section>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
export default function Landing() {
  return (
    <>
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <SDGSection />
      <CTA />
    </>
  );
}
