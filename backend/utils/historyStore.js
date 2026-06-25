// In-memory store for scan history (use a DB in production)
const scanHistory = [];

const addScan = (scan) => {
  scanHistory.unshift({ ...scan, id: Date.now().toString(), timestamp: new Date().toISOString() });
  // Keep only last 50 scans
  if (scanHistory.length > 50) scanHistory.pop();
};

const getHistory = () => scanHistory;

const getStats = () => {
  const categories = {};
  let totalScans = scanHistory.length;

  scanHistory.forEach((scan) => {
    const cat = scan.category || 'Unknown';
    categories[cat] = (categories[cat] || 0) + 1;
  });

  const mostCommon = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];

  return {
    totalScans,
    categories,
    mostCommon: mostCommon ? mostCommon[0] : null,
    recyclableCount: scanHistory.filter((s) => s.recyclable).length,
    hazardousCount: scanHistory.filter((s) => s.hazardous).length,
    carbonSaved: (scanHistory.filter((s) => s.recyclable).length * 0.2).toFixed(2),
  };
};

module.exports = { addScan, getHistory, getStats };
