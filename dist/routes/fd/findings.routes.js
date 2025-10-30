"use strict";
/**
 * Findings Routes
 * Based on finding_api.md documentation
 * Defines all findings API endpoints
 */
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const error_handler_1 = require("../../utils/error-handler");
const validation_1 = require("../../middleware/validation");
const auth_1 = require("../../middleware/auth");
const findings_controller_1 = require("../../controllers/fd/findings.controller");
const findings_dto_1 = require("../../dto/fd/findings.dto");
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   - name: "Findings Dashboard"
 *     description: "Comprehensive survey findings and analysis data for Bihar Poll 2025"
 */
/**
 * GET /api/dashboard/findings/vote-share-estimates
 * Get vote share estimates
 * PRIMARY USED IN FINDINGS DASHBOARD - Vote share analysis
 */
router.get('/vote-share-estimates', auth_1.requireAuthMiddleware, (0, validation_1.validateQuery)(findings_dto_1.VoteShareEstimatesDto), (0, error_handler_1.asyncHandler)(findings_controller_1.findingsController.getVoteShareEstimates));
/**
 * GET /api/dashboard/findings/gain-and-losses
 * Get gain and losses analysis
 * PRIMARY USED IN FINDINGS DASHBOARD - Vote migration analysis
 */
router.get('/gain-and-losses', auth_1.requireAuthMiddleware, (0, error_handler_1.asyncHandler)(findings_controller_1.findingsController.getGainAndLosses));
/**
 * GET /api/dashboard/findings/second-choice
 * Get second choice preferences
 * PRIMARY USED IN FINDINGS DASHBOARD - Strategic voting analysis
 */
router.get('/second-choice', auth_1.requireAuthMiddleware, (0, error_handler_1.asyncHandler)(findings_controller_1.findingsController.getSecondChoice));
/**
 * GET /api/dashboard/findings/approval-ratings
 * Get approval ratings
 * PRIMARY USED IN FINDINGS DASHBOARD - Government satisfaction analysis
 */
router.get('/approval-ratings', auth_1.requireAuthMiddleware, (0, error_handler_1.asyncHandler)(findings_controller_1.findingsController.getApprovalRatings));
/**
 * GET /api/dashboard/findings/wisdom-of-crowds
 * Get wisdom of crowds data
 * PRIMARY USED IN FINDINGS DASHBOARD - Public perception analysis
 */
router.get('/wisdom-of-crowds', auth_1.requireAuthMiddleware, (0, error_handler_1.asyncHandler)(findings_controller_1.findingsController.getWisdomOfCrowds));
/**
 * GET /api/dashboard/findings/chart-data
 * Get chart data for specific question and chart
 * PRIMARY USED IN FINDINGS DASHBOARD - Dynamic chart generation
 */
router.get('/chart-data', auth_1.requireAuthMiddleware, (0, validation_1.validateQuery)(findings_dto_1.ChartDataDto), (0, error_handler_1.asyncHandler)(findings_controller_1.findingsController.getChartData));
/**
 * GET /api/dashboard/findings/filter-options
 * Get available filter options
 * PRIMARY USED IN FINDINGS DASHBOARD - Filter configuration
 */
router.get('/filter-options', auth_1.requireAuthMiddleware, (0, error_handler_1.asyncHandler)(findings_controller_1.findingsController.getFilterOptions));
exports.default = router;
