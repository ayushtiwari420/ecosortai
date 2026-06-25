const { getHistory, getStats } = require('../utils/historyStore');

/**
 * GET /history
 */
function history(req, res) {
  const data = getHistory();
  res.json({ success: true, data });
}

/**
 * GET /history/stats
 */
function stats(req, res) {
  const data = getStats();
  res.json({ success: true, data });
}

module.exports = { history, stats };
