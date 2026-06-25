import React from 'react';
import { motion } from 'framer-motion';
import { RiLeafLine } from 'react-icons/ri';

export default function LoadingSpinner({ message = 'Analyzing...', size = 'md' }) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className={`${sizes[size]} rounded-full border-2 border-green-500/20 border-t-green-500`}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <RiLeafLine className="text-green-400 text-sm" />
        </div>
      </div>
      {message && (
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-gray-400 text-sm"
        >
          {message}
        </motion.p>
      )}
    </div>
  );
}
