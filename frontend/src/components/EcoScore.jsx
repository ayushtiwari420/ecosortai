import React from 'react';
import { motion } from 'framer-motion';

export default function EcoScore({ score = 5 }) {
  const stars = Math.round(Math.min(Math.max(score, 0), 10) / 2);
  const label = score >= 8 ? 'Excellent' : score >= 6 ? 'Good' : score >= 4 ? 'Fair' : 'Low';
  const color = score >= 8 ? 'text-green-400' : score >= 6 ? 'text-yellow-400' : score >= 4 ? 'text-orange-400' : 'text-red-400';

  return (
    <div className="flex flex-col items-start gap-1.5">
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 + 0.3, type: 'spring' }}
            className={`text-xl ${i < stars ? 'text-yellow-400' : 'text-gray-700'}`}
          >
            ★
          </motion.span>
        ))}
      </div>
      <p className={`text-xs font-semibold ${color}`}>
        Eco Score: {score}/10 — {label}
      </p>
    </div>
  );
}
