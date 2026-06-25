import React from 'react';
import { RiAlertLine } from 'react-icons/ri';

export default function Disclaimer() {
  return (
    <div className="flex items-start gap-3 p-4 bg-amber-500/8 border border-amber-500/20 rounded-xl">
      <RiAlertLine className="text-amber-400 text-lg flex-shrink-0 mt-0.5" />
      <p className="text-amber-300/80 text-xs leading-relaxed">
        <span className="font-semibold text-amber-400">AI Disclaimer:</span> AI predictions may occasionally be incorrect.
        Always follow your local municipality's recycling guidelines for confirmed disposal instructions.
      </p>
    </div>
  );
}
