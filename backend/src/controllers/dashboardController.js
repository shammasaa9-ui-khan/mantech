const dashboardService = require('../services/dashboardService');
const { successResponse, errorResponse } = require('../utils/responseHandler');

/**
 * Controller for dashboard endpoints
 */
class DashboardController {
  async getStats(req, res) {
    try {
      const stats = await dashboardService.getStats();
      return successResponse(res, stats, 'Dashboard statistics retrieved successfully');
    } catch (error) {
      return errorResponse(res, 'Failed to fetch dashboard statistics', 500, error);
    }
  }

  async getRecentProjects(req, res) {
    try {
      const limit = parseInt(req.query.limit, 10) || 5;
      const projects = await dashboardService.getRecentProjects(limit);
      return successResponse(res, projects, 'Recent projects retrieved successfully');
    } catch (error) {
      return errorResponse(res, 'Failed to fetch recent projects', 500, error);
    }
  }

  async getRecentAssets(req, res) {
    try {
      const limit = parseInt(req.query.limit, 10) || 5;
      const assets = await dashboardService.getRecentAssets(limit);
      return successResponse(res, assets, 'Recent assets retrieved successfully');
    } catch (error) {
      return errorResponse(res, 'Failed to fetch recent assets', 500, error);
    }
  }

  async getRecentMessages(req, res) {
    try {
      const limit = parseInt(req.query.limit, 10) || 5;
      const messages = await dashboardService.getRecentMessages(limit);
      return successResponse(res, messages, 'Recent contact messages retrieved successfully');
    } catch (error) {
      return errorResponse(res, 'Failed to fetch recent contact messages', 500, error);
    }
  }

  async getOverview(req, res) {
    try {
      const overview = await dashboardService.getOverview();
      return successResponse(res, overview, 'Dashboard overview retrieved successfully');
    } catch (error) {
      return errorResponse(res, 'Failed to fetch dashboard overview', 500, error);
    }
  }
}

module.exports = new DashboardController();
