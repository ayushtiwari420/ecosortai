const express = require('express');
const router = express.Router();
const { history, stats } = require('../controllers/historyController');

router.get('/', history);
router.get('/stats', stats);

module.exports = router;
