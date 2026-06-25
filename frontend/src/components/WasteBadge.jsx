import React from 'react';
import { motion } from 'framer-motion';
import { getCategoryStyle } from '../services/wasteCategories';

export default function WasteBadge({ category, size = 'md', showIcon = true }) {
  const style = getCategoryStyle(category);

  const sizes = {
    sm: 'px-2.5 py-1 text-xs gap-1.5',
    md: 'px-3.5 py-1.5 text-sm gap-2',
    lg: 'px-5 py-2.5 text-base gap-2.5',
  };

  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 400 }}
      className={`inline-flex items-center rounded-full font-semibold ${sizes[size]} ${style.bg} ${style.text} border ${style.border}`}
    >
      {showIcon && <span className="text-base leading-none">{style.icon}</span>}
      {category}
    </motion.span>
  );
}
