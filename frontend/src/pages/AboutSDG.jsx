import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiGlobalLine, RiLeafLine, RiArrowRightLine, RiRecycleLine, RiHeartLine } from 'react-icons/ri';
import { FadeIn, SlideIn } from '../components/AnimatedComponents';

const STATS = [
  { value: '2B+', label: 'People lack access to waste collection', color: 'text-red-400' },
  { value: '50M', label: 'Metric tons of e-waste generated yearly', color: 'text-purple-400' },
  { value: '1.3B', label: 'Tons of food wasted globally per year', color: 'text-amber-400' },
  { value: '91%', label: 'Of plastic waste is never recycled', color: 'text-orange-400' },
  { value: '8M', label: 'Tons of plastic enter oceans annually', color: 'text-blue-400' },
  { value: '10%', label: 'Global GHG from food waste alone', color: 'text-green-400' },
];

const TARGETS = [
  {
    id: '12.1',
    title: 'Sustainable Consumption Frameworks',
    desc: 'Implement the 10-Year Framework of Programmes on Sustainable Consumption and Production Patterns.',
    icon: '📋',
  },
  {
    id: '12.3',
    title: 'Halve Global Food Waste',
    desc: 'By 2030, halve per capita global food waste at the retail and consumer levels.',
    icon: '🥗',
  },
  {
    id: '12.4',
    title: 'Sound Chemical Management',
    desc: 'Achieve environmentally sound management of chemicals and all wastes throughout their life cycle.',
    icon: '⚗️',
  },
  {
    id: '12.5',
    title: 'Reduce Waste Generation',
    desc: 'By 2030, substantially reduce waste generation through prevention, reduction, recycling and reuse.',
    icon: '♻️',
  },
  {
    id: '12.7',
    title: 'Sustainable Public Procurement',
    desc: 'Promote public procurement practices that are sustainable, in accordance with national policies.',
    icon: '🏛️',
  },
  {
    id: '12.8',
    title: 'Universal Sustainability Awareness',
    desc: 'Ensure people everywhere have information for sustainable development and lifestyles.',
    icon: '📚',
  },
];

export default function AboutSDG() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Hero */}
      <FadeIn>
        <div className="text-center mb-16">
          <div className="section-tag mx-auto mb-5"><RiGlobalLine /> UN SDG 12</div>
          <h1 className="text-5xl sm:text-6xl font-black text-white mb-5 leading-tight">
            Responsible{' '}
            <span className="text-gradient">Consumption</span>
            <br />& Production
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            EcoSort AI is built around SDG 12 — ensuring sustainable consumption and production
            patterns through AI-powered waste education and intelligent sorting guidance.
          </p>
        </div>
      </FadeIn>

      {/* What is SDG 12 */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <SlideIn direction="left">
          <div className="glass rounded-3xl p-8 border border-green-500/15 h-full">
            <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center mb-5">
              <RiGlobalLine className="text-green-400 text-3xl" />
            </div>
            <h2 className="text-2xl font-black text-white mb-4">What is SDG 12?</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              Sustainable Development Goal 12 is part of the United Nations 2030 Agenda. It focuses on ensuring
              that humans produce and consume goods and services in a way that protects the environment
              and supports long-term human wellbeing.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Current global consumption patterns far exceed what the Earth can sustainably provide.
              SDG 12 pushes for systemic changes in how we produce, consume, and dispose.
            </p>
          </div>
        </SlideIn>

        <SlideIn direction="right">
          <div className="glass rounded-3xl p-8 border border-blue-500/10 h-full">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-5">
              <RiRecycleLine className="text-blue-400 text-3xl" />
            </div>
            <h2 className="text-2xl font-black text-white mb-4">Why Does It Matter?</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              The world generates over 2.01 billion tonnes of municipal solid waste every year. By 2050,
              that number is projected to increase to 3.4 billion tonnes if nothing changes.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Proper waste management reduces greenhouse gas emissions, protects ecosystems, preserves
              natural resources, and creates economic opportunities through a circular economy.
            </p>
          </div>
        </SlideIn>
      </div>

      {/* Statistics */}
      <FadeIn>
        <div className="mb-16">
          <div className="text-center mb-10">
            <div className="section-tag mx-auto mb-4">Environmental Crisis</div>
            <h2 className="text-4xl font-black text-white">The Numbers Don't Lie</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {STATS.map(({ value, label, color }, i) => (
              <FadeIn key={value} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 text-center card-hover border border-white/5">
                  <p className={`text-4xl font-black mb-2 ${color}`}>{value}</p>
                  <p className="text-gray-500 text-sm">{label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* SDG Targets */}
      <FadeIn>
        <div className="mb-16">
          <div className="text-center mb-10">
            <div className="section-tag mx-auto mb-4"><RiLeafLine /> SDG 12 Targets</div>
            <h2 className="text-4xl font-black text-white">
              What We're Working <span className="text-gradient">Towards</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TARGETS.map(({ id, title, desc, icon }, i) => (
              <FadeIn key={id} delay={i * 0.07}>
                <div className="glass rounded-2xl p-6 card-hover border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{icon}</span>
                    <span className="px-2.5 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded-lg border border-green-500/20">
                      Target {id}
                    </span>
                  </div>
                  <h3 className="text-white font-bold mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* EcoSort Alignment */}
      <FadeIn>
        <div className="glass rounded-3xl p-8 sm:p-12 border border-green-500/10 glow-green relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl" />
          <div className="relative text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <RiHeartLine className="text-green-400 text-3xl" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4">
              How EcoSort AI <span className="text-gradient">Supports SDG 12</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              By making waste identification instant and intelligent, EcoSort AI directly contributes to
              SDG 12.5 (reduce waste generation) and 12.8 (sustainability awareness). Every scan educates
              a user, reduces misclassified waste, and moves us closer to a circular economy.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8 text-left">
              {[
                { icon: '🎯', title: 'Educates', desc: 'Teaches correct disposal for every waste type' },
                { icon: '📊', title: 'Tracks', desc: 'Monitors personal waste patterns and carbon saved' },
                { icon: '🌍', title: 'Scales', desc: 'Free access helps communities worldwide' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="bg-white/3 rounded-xl p-4 border border-white/5 text-center">
                  <div className="text-2xl mb-2">{icon}</div>
                  <p className="text-white text-sm font-bold mb-1">{title}</p>
                  <p className="text-gray-600 text-xs">{desc}</p>
                </div>
              ))}
            </div>
            <Link to="/scanner" className="btn-primary text-base px-8 py-4">
              Start Contributing <RiArrowRightLine />
            </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
