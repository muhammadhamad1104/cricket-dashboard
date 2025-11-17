// routes/index.js
const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

// 1. Homepage
router.get('/', dashboardController.getHome);

// 2. Scoreboard
router.get('/scoreboard', dashboardController.getScoreboard);

// 3. Series Info
router.get('/series', dashboardController.getSeriesInfo);

// 4. Teams
router.get('/teams', dashboardController.getTeams);

// 5. Player detail
router.get('/players/:id', dashboardController.getPlayerDetail);

// 6. Search player
router.get('/search', dashboardController.getSearchPage);
router.post('/search', dashboardController.postSearchPlayer);

module.exports = router;
