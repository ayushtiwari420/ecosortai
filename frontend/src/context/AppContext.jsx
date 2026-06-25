import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [scanHistory, setScanHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ecosort_history') || '[]');
    } catch {
      return [];
    }
  });

  const [lastResult, setLastResult] = useState(null);
  const [theme, setTheme] = useState('dark');

  // Persist history
  useEffect(() => {
    localStorage.setItem('ecosort_history', JSON.stringify(scanHistory.slice(0, 20)));
  }, [scanHistory]);

  const addScanResult = (result, imageUrl) => {
    const entry = {
      ...result,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      imageUrl,
    };
    setScanHistory((prev) => [entry, ...prev.slice(0, 19)]);
    setLastResult(entry);
  };

  const clearHistory = () => setScanHistory([]);

  const getStats = () => {
    const categories = {};
    scanHistory.forEach((s) => {
      const cat = s.category || 'Unknown';
      categories[cat] = (categories[cat] || 0) + 1;
    });
    const mostCommon = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];
    return {
      totalScans: scanHistory.length,
      categories,
      mostCommon: mostCommon ? mostCommon[0] : null,
      recyclableCount: scanHistory.filter((s) => s.recyclable).length,
      hazardousCount: scanHistory.filter((s) => s.hazardous).length,
      carbonSaved: (scanHistory.filter((s) => s.recyclable).length * 0.2).toFixed(2),
    };
  };

  return (
    <AppContext.Provider value={{ scanHistory, lastResult, setLastResult, addScanResult, clearHistory, getStats, theme }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
