import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  RiDashboardLine, RiScanLine, RiRecycleLine, RiAlertLine,
  RiLeafLine, RiDeleteBinLine, RiCloudLine,
} from 'react-icons/ri';
import { useApp } from '../context/AppContext';
import WasteBadge from '../components/WasteBadge';
import { FadeIn } from '../components/AnimatedComponents';
import { DAILY_CHALLENGES, ECO_FACTS, getCategoryStyle } from '../services/wasteCategories';

// ─── Stat Card ─────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, color, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <div className="glass rounded-2xl p-6 card-hover border border-white/5">
        <div className={`w-12 h-12 ${color}/15 rounded-xl flex items-center justify-center mb-4`}>
          <Icon className={`${color} text-2xl`} />
        </div>
        <p className="text-3xl font-black text-white mb-1">{value}</p>
        <p className="text-gray-500 text-sm">{label}</p>
      </div>
    </FadeIn>
  );
}

// ─── Pie Chart ────────────────────────────────────────────────────────────────
function WastePieChart({ categories }) {
  const data = Object.entries(categories).map(([name, value]) => ({
    name,
    value,
    fill: getCategoryStyle(name).dot,
  }));

  if (data.length === 0) return null;

  return (
    <div className="glass rounded-2xl p-6 border border-white/5">
      <h3 className="text-white font-bold mb-5 flex items-center gap-2">
        <RiLeafLine className="text-green-400" /> Waste Distribution
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#161b22',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              color: '#e5e7eb',
              fontSize: '13px',
            }}
          />
          <Legend
            formatter={(value) => <span style={{ color: '#9ca3af', fontSize: '12px' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const { scanHistory, clearHistory, getStats } = useApp();
  const stats = getStats();

  const [dailyChallenge] = useState(() => DAILY_CHALLENGES[Math.floor(Math.random() * DAILY_CHALLENGES.length)]);
  const [dailyFact] = useState(() => ECO_FACTS[Math.floor(Math.random() * ECO_FACTS.length)]);

  const difficultyColor = { Easy: 'text-green-400', Medium: 'text-yellow-400', Hard: 'text-red-400' };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <FadeIn>
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="section-tag mb-2"><RiDashboardLine /> Dashboard</div>
            <h1 className="text-4xl font-black text-white">Your <span className="text-gradient">Eco Dashboard</span></h1>
            <p className="text-gray-500 mt-1">Track your waste sorting progress and environmental impact</p>
          </div>
          <div className="flex gap-3">
            {scanHistory.length > 0 && (
              <button
                onClick={() => { if (confirm('Clear all scan history?')) clearHistory(); }}
                className="p-2.5 glass rounded-xl border border-white/8 text-gray-500 hover:text-red-400 hover:border-red-500/30 transition-all"
                title="Clear history"
              >
                <RiDeleteBinLine className="text-lg" />
              </button>
            )}
            <Link to="/scanner" className="btn-primary py-2.5">
              <RiScanLine /> New Scan
            </Link>
          </div>
        </div>
      </FadeIn>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={RiScanLine} label="Total Scans" value={stats.totalScans} color="text-blue-400" delay={0} />
        <StatCard icon={RiRecycleLine} label="Recyclable Items" value={stats.recyclableCount} color="text-green-400" delay={0.08} />
        <StatCard icon={RiAlertLine} label="Hazardous Items" value={stats.hazardousCount} color="text-red-400" delay={0.16} />
        <StatCard icon={RiCloudLine} label="Carbon Saved (kg)" value={`${stats.carbonSaved}`} color="text-emerald-400" delay={0.24} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Pie Chart */}
        <div className="lg:col-span-2">
          {Object.keys(stats.categories).length > 0 ? (
            <FadeIn delay={0.2}>
              <WastePieChart categories={stats.categories} />
            </FadeIn>
          ) : (
            <FadeIn delay={0.2}>
              <div className="glass rounded-2xl p-10 border border-white/5 text-center">
                <RiScanLine className="text-gray-600 text-5xl mx-auto mb-4" />
                <p className="text-gray-500 font-medium">No scan data yet</p>
                <p className="text-gray-600 text-sm mt-1">Scan some waste items to see your distribution chart</p>
                <Link to="/scanner" className="btn-primary mt-5 inline-flex">
                  <RiScanLine /> Start Scanning
                </Link>
              </div>
            </FadeIn>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Daily Challenge */}
          <FadeIn delay={0.3}>
            <div className="glass rounded-2xl p-5 border border-green-500/15">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🎯</span>
                <h3 className="text-white font-bold text-sm">Daily Eco Challenge</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-3">{dailyChallenge.challenge}</p>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-xs">{dailyChallenge.category}</span>
                <span className={`text-xs font-semibold ${difficultyColor[dailyChallenge.difficulty]}`}>
                  {dailyChallenge.difficulty}
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-white/5">
                <p className="text-green-400 text-xs">💚 {dailyChallenge.impact}</p>
              </div>
            </div>
          </FadeIn>

          {/* Most Common */}
          {stats.mostCommon && (
            <FadeIn delay={0.35}>
              <div className="glass rounded-2xl p-5 border border-white/5">
                <p className="text-gray-500 text-xs mb-2 uppercase tracking-wider">Most Scanned Category</p>
                <WasteBadge category={stats.mostCommon} size="md" />
                <p className="text-gray-600 text-xs mt-3">
                  {stats.categories[stats.mostCommon]}x scanned — Consider reducing this waste type
                </p>
              </div>
            </FadeIn>
          )}

          {/* Eco Fact */}
          <FadeIn delay={0.4}>
            <div className="glass rounded-2xl p-5 border border-purple-500/15 bg-purple-500/3">
              <p className="text-gray-500 text-xs mb-2 uppercase tracking-wider">💡 Eco Fact</p>
              <p className="text-gray-300 text-sm leading-relaxed italic">"{dailyFact}"</p>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Category Breakdown */}
      {Object.keys(stats.categories).length > 0 && (
        <FadeIn delay={0.35}>
          <div className="glass rounded-2xl p-6 border border-white/5 mb-8">
            <h3 className="text-white font-bold mb-5 flex items-center gap-2">
              <RiLeafLine className="text-green-400" /> Category Breakdown
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(stats.categories).map(([cat, count]) => {
                const style = getCategoryStyle(cat);
                const pct = Math.round((count / stats.totalScans) * 100);
                return (
                  <div key={cat} className={`p-4 ${style.bg} rounded-xl border ${style.border}`}>
                    <div className="flex items-center justify-between mb-2">
                      <WasteBadge category={cat} size="sm" />
                      <span className={`font-black text-lg ${style.text}`}>{count}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full"
                        style={{ background: style.dot }}
                      />
                    </div>
                    <p className="text-gray-600 text-xs mt-1.5">{pct}% of total scans</p>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      )}

      {/* Recent Scans */}
      <FadeIn delay={0.4}>
        <div className="glass rounded-2xl border border-white/5">
          <div className="p-5 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-white font-bold flex items-center gap-2">
              <RiScanLine className="text-green-400" /> Recent Scans
            </h3>
            <span className="text-gray-600 text-sm">{scanHistory.length} items</span>
          </div>
          {scanHistory.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-gray-500 text-sm">No scans yet. Start scanning waste items!</p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {scanHistory.slice(0, 10).map((scan, i) => (
                <motion.div
                  key={scan.id || i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-4 p-4 hover:bg-white/2 transition-colors"
                >
                  {scan.imageUrl ? (
                    <img src={scan.imageUrl} alt={scan.item} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">
                      {getCategoryStyle(scan.category)?.icon || '🗑️'}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{scan.item || 'Unknown Item'}</p>
                    <p className="text-gray-500 text-xs">
                      {new Date(scan.timestamp).toLocaleDateString()} · {scan.confidence || 'N/A'} confidence
                    </p>
                  </div>
                  <WasteBadge category={scan.category} size="sm" showIcon={false} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </FadeIn>
    </div>
  );
}
