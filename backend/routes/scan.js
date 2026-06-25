const express = require('express');
const router = express.Router();
const { scanWaste } = require('../controllers/scanController');

router.post('/', scanWaste);

module.exports = router;
