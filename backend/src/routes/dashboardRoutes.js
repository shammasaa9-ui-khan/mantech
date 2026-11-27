const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

/**
 * Dashboard Routes
 */
router.get('/stats', (req, res) => dashboardController.getStats(req, res));
router.get('/recent-projects', (req, res) => dashboardController.getRecentProjects(req, res));
router.get('/recent-assets', (req, res) => dashboardController.getRecentAssets(req, res));
router.get('/recent-messages', (req, res) => dashboardController.getRecentMessages(req, res));
router.get('/overview', (req, res) => dashboardController.getOverview(req, res));

module.exports = router;
