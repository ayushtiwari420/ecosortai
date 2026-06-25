import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RiArrowLeftLine, RiScanLine, RiRecycleLine, RiLeafLine,
  RiAlertLine, RiCheckboxCircleLine, RiCloseCircleLine,
  RiTimeLine, RiDropLine, RiLightbulbLine, RiShareLine,
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';
import WasteBadge from '../components/WasteBadge';
import EcoScore from '../components/EcoScore';
import Disclaimer from '../components/Disclaimer';
import { FadeIn, AnimatedCard, StaggerContainer } from '../components/AnimatedComponents';
import { getCategoryStyle } from '../services/wasteCategories';

// ─── Info Row Component ───────────────────────────────────────────────────────
function InfoRow({ icon: Icon, label, value, highlight }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon className="text-green-400 text-base" />
      </div>
      <div>
        <p className="text-gray-500 text-xs mb-0.5">{label}</p>
        <p className={`text-sm font-medium ${highlight ? 'text-green-400' : 'text-gray-200'}`}>{value}</p>
      </div>
    </div>
  );
}

// ─── Yes/No Chip ─────────────────────────────────────────────────────────────
function YesNoChip({ value, label }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/3 rounded-xl border border-white/5">
      <span className="text-gray-400 text-sm">{label}</span>
      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${
        value ? 'bg-green-500/15 text-green-400' : 'bg-red-500/15 text-red-400'
      }`}>
        {value ? <RiCheckboxCircleLine /> : <RiCloseCircleLine />}
        {value ? 'Yes' : 'No'}
      </div>
    </div>
  );
}

// ─── Result Page ──────────────────────────────────────────────────────────────
export default function Result() {
  const navigate = useNavigate();
  const { lastResult } = useApp();

  if (!lastResult) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <RiScanLine className="text-green-400 text-4xl" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">No Result Found</h2>
          <p className="text-gray-500 mb-6">Scan a waste item first to see its analysis.</p>
          <Link to="/scanner" className="btn-primary">
            <RiScanLine /> Go to Scanner
          </Link>
        </div>
      </div>
    );
  }

  const data = lastResult;
  const style = getCategoryStyle(data.category);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <FadeIn>
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/scanner')}
            className="p-2 rounded-xl glass border border-white/8 text-gray-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <RiArrowLeftLine className="text-xl" />
          </button>
          <div>
            <div className="section-tag mb-1"><RiLeafLine /> Analysis Complete</div>
            <h1 className="text-3xl font-black text-white">{data.item || 'Waste Item'}</h1>
          </div>
        </div>
      </FadeIn>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-5">
          {/* Image */}
          {data.imageUrl && (
            <FadeIn delay={0.1}>
              <div className="glass rounded-2xl overflow-hidden border border-white/8">
                <img src={data.imageUrl} alt={data.item} className="w-full aspect-square object-cover" />
              </div>
            </FadeIn>
          )}

          {/* Category Badge */}
          <FadeIn delay={0.2}>
            <div className={`glass rounded-2xl p-5 border ${style.border} ${style.bg}`}>
              <p className="text-gray-500 text-xs mb-3 uppercase tracking-wider">Waste Category</p>
              <WasteBadge category={data.category} size="lg" />
              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-gray-500 text-xs mb-1">Recommended Bin</p>
                <p className="text-gray-200 text-sm font-medium">{style.bin}</p>
              </div>
              <div className="mt-3">
                <p className="text-gray-500 text-xs mb-1">AI Confidence</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: data.confidence || '90%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                    />
                  </div>
                  <span className="text-green-400 text-sm font-bold">{data.confidence || 'N/A'}</span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Eco Score */}
          <FadeIn delay={0.3}>
            <div className="glass rounded-2xl p-5 border border-white/8">
              <p className="text-gray-500 text-xs mb-3 uppercase tracking-wider">Environmental Score</p>
              <EcoScore score={data.environmentalScore || 5} />
            </div>
          </FadeIn>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Quick Facts */}
          <FadeIn delay={0.15}>
            <div className="grid grid-cols-2 gap-3">
              <YesNoChip value={data.recyclable} label="Recyclable" />
              <YesNoChip value={data.reusable} label="Reusable" />
            </div>
          </FadeIn>

          {/* Item Details */}
          <FadeIn delay={0.2}>
            <div className="glass rounded-2xl p-6 border border-white/8">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <RiLeafLine className="text-green-400" /> Item Details
              </h3>
              <InfoRow icon={RiLeafLine} label="Material" value={data.material || 'Unknown'} />
              <InfoRow icon={RiTimeLine} label="Decomposition Time" value={data.decomposition || 'Unknown'} />
              <InfoRow icon={RiDropLine} label="Carbon Impact" value={data.carbonImpact || 'Not available'} />
            </div>
          </FadeIn>

          {/* Disposal Method */}
          <FadeIn delay={0.25}>
            <div className="glass rounded-2xl p-6 border border-white/8">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <RiRecycleLine className="text-green-400" /> How to Dispose
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">{data.dispose}</p>
              {data.recyclabilityReason && (
                <div className="mt-4 p-3 bg-white/3 rounded-xl border border-white/5">
                  <p className="text-gray-500 text-xs mb-1">Why?</p>
                  <p className="text-gray-400 text-sm">{data.recyclabilityReason}</p>
                </div>
              )}
            </div>
          </FadeIn>

          {/* Reuse Suggestion */}
          {data.reuse && (
            <FadeIn delay={0.3}>
              <div className="glass rounded-2xl p-6 border border-green-500/15">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <RiLightbulbLine className="text-yellow-400" /> Reuse Idea
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">{data.reuse}</p>
              </div>
            </FadeIn>
          )}

          {/* Environmental Impact */}
          {data.impact && (
            <FadeIn delay={0.35}>
              <div className="glass rounded-2xl p-6 border border-white/8">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <RiAlertLine className="text-orange-400" /> Environmental Impact
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">{data.impact}</p>
              </div>
            </FadeIn>
          )}

          {/* Recycling Tips */}
          {data.tips && data.tips.length > 0 && (
            <FadeIn delay={0.4}>
              <div className="glass rounded-2xl p-6 border border-white/8">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <RiLightbulbLine className="text-green-400" /> Recycling Tips
                </h3>
                <ul className="space-y-2.5">
                  {data.tips.map((tip, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.08 }}
                      className="flex items-start gap-2.5 text-sm text-gray-300"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                      {tip}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          )}

          {/* Interesting Fact */}
          {data.fact && (
            <FadeIn delay={0.45}>
              <div className="glass rounded-2xl p-6 border border-purple-500/15 bg-purple-500/5">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <span className="text-xl">💡</span> Did You Know?
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed italic">"{data.fact}"</p>
              </div>
            </FadeIn>
          )}
        </div>
      </div>

      {/* Actions */}
      <FadeIn delay={0.5}>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link to="/scanner" className="btn-primary flex-1 justify-center py-3.5">
            <RiScanLine /> Scan Another Item
          </Link>
          <Link to="/dashboard" className="btn-secondary flex-1 justify-center py-3.5">
            View Dashboard
          </Link>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: 'EcoSort AI Result', text: `${data.item} — ${data.category}. Dispose: ${data.dispose}` });
              }
            }}
            className="btn-secondary px-6"
          >
            <RiShareLine /> Share
          </button>
        </div>
      </FadeIn>

      <FadeIn delay={0.55}>
        <div className="mt-6">
          <Disclaimer />
        </div>
      </FadeIn>
    </div>
  );
}
