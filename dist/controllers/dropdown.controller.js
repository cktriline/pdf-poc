"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dropdownController = exports.DropdownController = void 0;
const dropdown_service_1 = require("../services/dropdown.service");
const error_handler_1 = require("../utils/error-handler");
const response_1 = require("../utils/response");
const logger_1 = require("../utils/logger");
/**
 * Dropdown Controller
 * Handles HTTP requests for dropdown data
 * Based on interview_log_related_api.md specifications
 */
class DropdownController {
    service;
    constructor() {
        this.service = new dropdown_service_1.DropdownService();
    }
    /**
     * @swagger
     * /api/dropdown/agencies:
     *   get:
     *     summary: Get all agencies for agency filter dropdown
     *     description: Retrieve all agencies for the interview log agency filter dropdown
     *     tags:
     *       - Dropdown APIs
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Agencies retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: "success"
     *                 data:
     *                   type: object
     *                   additionalProperties:
     *                     type: string
     *                   example:
     *                     "1": "Agency A"
     *                     "2": "Agency B"
     *                     "5": "Survey Agency"
     *                     "10": "Field Agency"
     *       500:
     *         description: Internal server error
     */
    getAgencies = (0, error_handler_1.asyncHandler)(async (req, res) => {
        const userId = req.user?.id || 'unknown';
        try {
            logger_1.logger.info('DropdownController: Getting agencies', { userId });
            const result = await this.service.getAgencies();
            logger_1.logger.info('DropdownController: Successfully retrieved agencies', {
                userId,
                count: Object.keys(result.data).length
            });
            res.json(result);
        }
        catch (error) {
            logger_1.logger.error('DropdownController: Error getting agencies', { error, userId });
            response_1.ResponseHelper.internalError(res, 'Failed to retrieve agencies');
        }
    });
    /**
     * @swagger
     * /api/dropdown/ac-list:
     *   get:
     *     summary: Get all Assembly Constituencies
     *     description: Retrieve all Assembly Constituencies for the AC filter dropdown
     *     tags:
     *       - Dropdown APIs
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: AC list retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: "success"
     *                 data:
     *                   type: object
     *                   additionalProperties:
     *                     type: string
     *                   example:
     *                     "101": "New Delhi"
     *                     "102": "Chandni Chowk"
     *                     "103": "Karol Bagh"
     *                     "104": "Rajouri Garden"
     *       500:
     *         description: Internal server error
     */
    getACList = (0, error_handler_1.asyncHandler)(async (req, res) => {
        const userId = req.user?.id || 'unknown';
        const agencyId = req.user?.agency;
        try {
            logger_1.logger.info('DropdownController: Getting AC list', { userId, agencyId });
            const result = await this.service.getACList(agencyId);
            logger_1.logger.info('DropdownController: Successfully retrieved AC list', {
                userId,
                agencyId,
                count: Object.keys(result.data).length
            });
            res.json(result);
        }
        catch (error) {
            logger_1.logger.error('DropdownController: Error getting AC list', { error, userId, agencyId });
            response_1.ResponseHelper.internalError(res, 'Failed to retrieve AC list');
        }
    });
    /**
     * @swagger
     * /api/dropdown/polling-stations:
     *   get:
     *     summary: Get all polling stations
     *     description: Retrieve all polling stations without any filtering
     *     tags:
     *       - Dropdown APIs
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Polling stations retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: "success"
     *                 data:
     *                   type: object
     *                   additionalProperties:
     *                     type: string
     *                   example:
     *                     "1": "Government School No. 1"
     *                     "2": "Community Center"
     *                     "3": "Municipal Office"
     *                     "4": "Primary Health Center"
     *       500:
     *         description: Internal server error
     */
    getPollingStations = (0, error_handler_1.asyncHandler)(async (req, res) => {
        const userId = req.user?.id || 'unknown';
        try {
            logger_1.logger.info('DropdownController: Getting all polling stations', { userId });
            const result = await this.service.getPollingStations();
            logger_1.logger.info('DropdownController: Successfully retrieved all polling stations', {
                userId,
                count: Object.keys(result.data).length
            });
            res.json(result);
        }
        catch (error) {
            logger_1.logger.error('DropdownController: Error getting polling stations', { error, userId });
            response_1.ResponseHelper.internalError(res, 'Failed to retrieve polling stations');
        }
    });
    /**
     * @swagger
     * /api/dropdown/users:
     *   get:
     *     summary: Get all users
     *     description: Retrieve all users without any filtering
     *     tags:
     *       - Dropdown APIs
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Users retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: "success"
     *                 data:
     *                   type: object
     *                   additionalProperties:
     *                     type: string
     *                   example:
     *                     "USER001": "USER001"
     *                     "USER002": "USER002"
     *                     "USER005": "USER005"
     *                     "SUPERVISOR01": "SUPERVISOR01"
     *       500:
     *         description: Internal server error
     */
    getUsers = (0, error_handler_1.asyncHandler)(async (req, res) => {
        const userId = req.user?.id || 'unknown';
        try {
            logger_1.logger.info('DropdownController: Getting all users', { userId });
            const result = await this.service.getUsers();
            logger_1.logger.info('DropdownController: Successfully retrieved all users', {
                userId,
                count: Object.keys(result.data).length
            });
            res.json(result);
        }
        catch (error) {
            logger_1.logger.error('DropdownController: Error getting users', { error, userId });
            response_1.ResponseHelper.internalError(res, 'Failed to retrieve users');
        }
    });
    /**
     * @swagger
     * /api/dropdown/interviewers:
     *   get:
     *     summary: Get all interviewers
     *     description: Retrieve all interviewers without any filtering
     *     tags:
     *       - Dropdown APIs
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Interviewers retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: "success"
     *                 data:
     *                   type: object
     *                   additionalProperties:
     *                     type: string
     *                   example:
     *                     "INT1": "INT1"
     *                     "INT2": "INT2"
     *                     "INT5": "INT5"
     *                     "INT10": "INT10"
     *       500:
     *         description: Internal server error
     */
    getInterviewers = (0, error_handler_1.asyncHandler)(async (req, res) => {
        const userId = req.user?.id || 'unknown';
        try {
            logger_1.logger.info('DropdownController: Getting all interviewers', { userId });
            const result = await this.service.getInterviewers();
            logger_1.logger.info('DropdownController: Successfully retrieved all interviewers', {
                userId,
                count: Object.keys(result.data).length
            });
            res.json(result);
        }
        catch (error) {
            logger_1.logger.error('DropdownController: Error getting interviewers', { error, userId });
            response_1.ResponseHelper.internalError(res, 'Failed to retrieve interviewers');
        }
    });
    /**
     * @swagger
     * /api/dropdown/qc-agency:
     *   get:
     *     summary: Get all QC agencies for QC agency filter dropdown
     *     description: Retrieve all active QC agencies for the QC agency filter dropdown with formatted display text
     *     tags:
     *       - Dropdown APIs
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: QC agencies retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: "success"
     *                 data:
     *                   type: object
     *                   additionalProperties:
     *                     type: string
     *                   example:
     *                     "1": "QC Agency A (supervisor1)"
     *                     "2": "QC Agency B (supervisor2)"
     *                     "3": "QC Agency C"
     *                     "4": "Field QC Agency (field_supervisor)"
     *       500:
     *         description: Internal server error
     */
    getQCAgencies = (0, error_handler_1.asyncHandler)(async (req, res) => {
        const userId = req.user?.id || 'unknown';
        try {
            logger_1.logger.info('DropdownController: Getting QC agencies', { userId });
            const result = await this.service.getQCAgencies();
            logger_1.logger.info('DropdownController: Successfully retrieved QC agencies', {
                userId,
                count: Object.keys(result.data).length
            });
            res.json(result);
        }
        catch (error) {
            logger_1.logger.error('DropdownController: Error getting QC agencies', { error, userId });
            response_1.ResponseHelper.internalError(res, 'Failed to retrieve QC agencies');
        }
    });
}
exports.DropdownController = DropdownController;
// Export controller instance
exports.dropdownController = new DropdownController();
