import React from 'react';

export default function SkeletonCard({ lines = 3 }) {
  return (
    <div className="glass rounded-2xl p-6 space-y-3">
      <div className="shimmer h-4 rounded-lg w-2/3"></div>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="shimmer h-3 rounded-lg"
          style={{ width: `${90 - i * 10}%` }}
        />
      ))}
    </div>
  );
}
