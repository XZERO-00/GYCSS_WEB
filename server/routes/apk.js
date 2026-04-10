const express = require('express');
const router = express.Router();
const { getLatestApk } = require('../controllers/apkController');
router.get('/latest', getLatestApk);
module.exports = router;
