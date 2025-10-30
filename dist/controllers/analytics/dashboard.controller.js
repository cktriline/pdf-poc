"use strict";
/**
 * Dashboard Controller - Refactored with Enterprise Architecture
 * PRIMARY USED IN PMT DASHBOARD - Dashboard overview and statistics with proper layering
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSampleStatistics = exports.getSurveyDates = exports.getPollingStationsProgress = exports.getACProgress = exports.getStatusBreakdown = exports.getDashboardOverview = exports.dashboardController = exports.DashboardController = void 0;
const response_1 = require("../../utils/response");
const messages_1 = require("../../constants/messages");
const service_container_1 = require("../../container/service-container");
/**
 * Dashboard Controller with proper enterprise architecture
 */
class DashboardController {
    analyticsService;
    constructor(analyticsService) {
        this.analyticsService = analyticsService || (0, service_container_1.getAnalyticsService)();
    }
    /**
     * @swagger
     * /api/dashboard/overview:
     *   get:
     *     summary: Get Dashboard overview statistics (PRIMARY USED IN PMT DASHBOARD)
     *     tags: [Analytics]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Dashboard overview retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/DashboardOverview'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getDashboardOverview = async (req, res, next) => {
        try {
            // Request is already validated by middleware
            const result = await this.analyticsService.getDashboardOverview();
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('SYSTEM', 'HEALTHY'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/dashboard/status-breakdown:
     *   get:
     *     summary: Get interview status breakdown (PRIMARY USED IN PMT DASHBOARD)
     *     tags: [Analytics]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Status breakdown retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/StatusBreakdown'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getStatusBreakdown = async (req, res, next) => {
        try {
            const result = await this.analyticsService.getStatusBreakdown();
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('SYSTEM', 'HEALTHY'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/dashboard/ac-progress:
     *   get:
     *     summary: Get Assembly Constituency progress (PRIMARY USED IN PMT DASHBOARD)
     *     tags: [Analytics]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: query
     *         name: min_sample_per_ac
     *         schema:
     *           type: integer
     *           default: 10
     *         description: Minimum sample per AC to consider as started
     *       - in: query
     *         name: ac_sample
     *         schema:
     *           type: integer
     *           default: 150
     *         description: Target sample per AC to consider as completed
     *     responses:
     *       200:
     *         description: AC progress retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ACProgress'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getACProgress = async (req, res, next) => {
        try {
            const { min_sample_per_ac = 10, ac_sample = 150 } = req.query;
            const result = await this.analyticsService.getACProgress(min_sample_per_ac, ac_sample);
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('SYSTEM', 'HEALTHY'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/dashboard/polling-stations:
     *   get:
     *     summary: Get polling stations progress (PRIMARY USED IN PMT DASHBOARD)
     *     tags: [Analytics]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: query
     *         name: ps_sample
     *         schema:
     *           type: integer
     *           default: 15
     *         description: Target sample per polling station
     *     responses:
     *       200:
     *         description: Polling stations progress retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/PollingStations'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getPollingStationsProgress = async (req, res, next) => {
        try {
            const { ps_sample = 15 } = req.query;
            const result = await this.analyticsService.getPollingStationsProgress(ps_sample);
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('SYSTEM', 'HEALTHY'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/dashboard/survey-dates:
     *   get:
     *     summary: Get survey start and end dates (PRIMARY USED IN PMT DASHBOARD)
     *     tags: [Analytics]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Survey dates retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/SurveyDates'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getSurveyDates = async (req, res, next) => {
        try {
            const result = await this.analyticsService.getSurveyDates();
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('SYSTEM', 'HEALTHY'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/dashboard/sample-statistics:
     *   get:
     *     summary: Get sample statistics (PRIMARY USED IN PMT DASHBOARD)
     *     tags: [Analytics]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Sample statistics retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/SampleStatistics'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getSampleStatistics = async (req, res, next) => {
        try {
            const result = await this.analyticsService.getSampleStatistics();
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('SYSTEM', 'HEALTHY'));
        }
        catch (error) {
            next(error);
        }
    };
}
exports.DashboardController = DashboardController;
// Export singleton instance
exports.dashboardController = new DashboardController();
// Export individual methods for backward compatibility
exports.getDashboardOverview = exports.dashboardController.getDashboardOverview;
exports.getStatusBreakdown = exports.dashboardController.getStatusBreakdown;
exports.getACProgress = exports.dashboardController.getACProgress;
exports.getPollingStationsProgress = exports.dashboardController.getPollingStationsProgress;
exports.getSurveyDates = exports.dashboardController.getSurveyDates;
exports.getSampleStatistics = exports.dashboardController.getSampleStatistics;
