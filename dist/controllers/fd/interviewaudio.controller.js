"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewAudioController = void 0;
const interviewaudio_service_1 = require("../../services/fd/interviewaudio.service");
const response_1 = require("../../utils/response");
const logger_1 = require("../../utils/logger");
const async_handler_1 = require("../../utils/async-handler");
const fs_1 = __importDefault(require("fs"));
/**
 * Interview Audio Controller
 * Handles HTTP requests for the Interview Audio module
 */
class InterviewAudioController {
    service;
    constructor() {
        this.service = new interviewaudio_service_1.InterviewAudioService();
    }
    /**
     * Get interview audio records with search and pagination
     */
    getInterviewAudioRecords = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            console.log('InterviewAudioController: Starting getInterviewAudioRecords');
            const result = await this.service.getInterviewAudioRecords(req.query);
            logger_1.logger.info('Interview audio records retrieved successfully', {
                recordCount: result.data.length,
                pagination: result.pagination
            });
            return response_1.ResponseHelper.success(res, result, result.message);
        }
        catch (error) {
            logger_1.logger.error('Error retrieving interview audio records:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve interview audio records', 500);
        }
    });
    /**
     * Get interview audio details by submission token
     */
    getInterviewAudioDetails = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const { submission_token } = req.params;
            if (!submission_token) {
                return response_1.ResponseHelper.error(res, 'Submission token is required', 400);
            }
            const result = await this.service.getInterviewAudioDetails(submission_token);
            logger_1.logger.info('Interview audio details retrieved successfully', {
                submissionToken: submission_token
            });
            return response_1.ResponseHelper.success(res, result, result.message);
        }
        catch (error) {
            logger_1.logger.error('Error retrieving interview audio details:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve interview audio details', 500);
        }
    });
    /**
     * Get interview audio statistics
     */
    getInterviewAudioStatistics = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const result = await this.service.getInterviewAudioStatistics(req.query);
            logger_1.logger.info('Interview audio statistics retrieved successfully');
            return response_1.ResponseHelper.success(res, result, result.message);
        }
        catch (error) {
            logger_1.logger.error('Error retrieving interview audio statistics:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve interview audio statistics', 500);
        }
    });
    /**
     * Get interview audio filter options
     */
    getInterviewAudioFilterOptions = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const result = await this.service.getFilterOptions();
            logger_1.logger.info('Interview audio filter options retrieved successfully');
            return response_1.ResponseHelper.success(res, result, result.message);
        }
        catch (error) {
            logger_1.logger.error('Error retrieving interview audio filter options:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve interview audio filter options', 500);
        }
    });
    /**
     * Get interview audio summary
     */
    getInterviewAudioSummary = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const result = await this.service.getInterviewAudioSummary();
            logger_1.logger.info('Interview audio summary retrieved successfully');
            return response_1.ResponseHelper.success(res, result, result.message);
        }
        catch (error) {
            logger_1.logger.error('Error retrieving interview audio summary:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve interview audio summary', 500);
        }
    });
    /**
     * Download audio file
     */
    downloadAudioFile = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const { submission_token, audio_column = 'audio1' } = req.query;
            if (!submission_token) {
                return response_1.ResponseHelper.error(res, 'Submission token is required', 400);
            }
            const result = await this.service.downloadAudioFile(submission_token, audio_column);
            if (!result.data.filePath) {
                return response_1.ResponseHelper.error(res, 'Audio file not found', 404);
            }
            // Check if file exists
            if (!fs_1.default.existsSync(result.data.filePath)) {
                return response_1.ResponseHelper.error(res, 'Audio file not found on disk', 404);
            }
            // Set headers for file download
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Content-Disposition', `attachment; filename="${result.data.filename}"`);
            // Stream the file
            const fileStream = fs_1.default.createReadStream(result.data.filePath);
            fileStream.pipe(res);
            logger_1.logger.info('Audio file downloaded successfully', {
                submissionToken: submission_token,
                filename: result.data.filename
            });
        }
        catch (error) {
            logger_1.logger.error('Error downloading audio file:', error);
            return response_1.ResponseHelper.error(res, 'Failed to download audio file', 500);
        }
    });
    /**
     * Export interview audio data
     */
    exportInterviewAudioData = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const exportData = await this.service.exportInterviewAudioData(req.query);
            const csvContent = this.service.generateCSVContent(exportData.data.records);
            // Set headers for CSV download
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', 'attachment; filename="interview_audio_data.csv"');
            res.send(csvContent);
            logger_1.logger.info('Interview audio data exported successfully', {
                recordCount: exportData.data.records.length
            });
        }
        catch (error) {
            logger_1.logger.error('Error exporting interview audio data:', error);
            return response_1.ResponseHelper.error(res, 'Failed to export interview audio data', 500);
        }
    });
    /**
     * Get dashboard data
     */
    getDashboardData = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const result = await this.service.getDashboardData();
            logger_1.logger.info('Interview audio dashboard data retrieved successfully');
            return response_1.ResponseHelper.success(res, result, result.message);
        }
        catch (error) {
            logger_1.logger.error('Error retrieving interview audio dashboard data:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve interview audio dashboard data', 500);
        }
    });
    /**
     * Get popup data
     */
    getPopupData = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const { submission_token } = req.params;
            if (!submission_token) {
                return response_1.ResponseHelper.error(res, 'Submission token is required', 400);
            }
            const result = await this.service.getPopupData(submission_token);
            logger_1.logger.info('Interview audio popup data retrieved successfully', {
                submissionToken: submission_token
            });
            return response_1.ResponseHelper.success(res, result, result.message);
        }
        catch (error) {
            logger_1.logger.error('Error retrieving interview audio popup data:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve interview audio popup data', 500);
        }
    });
    /**
     * Get filter options (alias for getInterviewAudioFilterOptions)
     */
    getFilterOptions = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        return this.getInterviewAudioFilterOptions(req, res, next);
    });
    /**
     * Get popup view (alias for getPopupData)
     */
    getPopupView = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        return this.getPopupData(req, res, next);
    });
    /**
     * @swagger
     * /api/fd/interviewaudio/search:
     *   get:
     *     summary: Search interview audio records with filters
     *     description: Search interview audio records with AC code, interview date, and server ID filters
     *     tags: [Interview Audio]
     *     parameters:
     *       - in: query
     *         name: ac_code
     *         required: false
     *         schema:
     *           type: integer
     *         description: AC code to filter by
     *         example: 76
     *       - in: query
     *         name: ac_name
     *         required: false
     *         schema:
     *           type: string
     *         description: AC name to filter by (partial match)
     *         example: "Sahebpur Kamal"
     *       - in: query
     *         name: interview_date
     *         required: false
     *         schema:
     *           type: string
     *           format: date
     *         description: Interview date to filter by (YYYY-MM-DD)
     *         example: "2025-04-10"
     *       - in: query
     *         name: server_id
     *         required: false
     *         schema:
     *           type: integer
     *         description: Server ID to filter by
     *         example: 188974
     *       - in: query
     *         name: page
     *         required: false
     *         schema:
     *           type: integer
     *           minimum: 1
     *         description: Page number for pagination
     *         example: 1
     *       - in: query
     *         name: limit
     *         required: false
     *         schema:
     *           type: integer
     *           minimum: 1
     *           maximum: 100
     *         description: Number of records per page
     *         example: 50
     *     responses:
     *       200:
     *         description: Search results retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                   example: true
     *                 data:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       server_id:
     *                         type: integer
     *                         description: Server ID
     *                       ac_code:
     *                         type: integer
     *                         description: AC code
     *                       ac_name:
     *                         type: string
     *                         description: AC name
     *                       interview_date:
     *                         type: string
     *                         format: date-time
     *                         description: Interview date
     *                       interview_audio:
     *                         type: string
     *                         description: Audio file name
     *                 pagination:
     *                   type: object
     *                   properties:
     *                     page:
     *                       type: integer
     *                     limit:
     *                       type: integer
     *                     total:
     *                       type: integer
     *                     total_pages:
     *                       type: integer
     *                 message:
     *                   type: string
     *                   example: "Interview audio search results retrieved successfully"
     *       400:
     *         description: Bad request
     *       500:
     *         description: Internal server error
     */
    getInterviewAudioSearch = (0, async_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            console.log('InterviewAudioController: Starting getInterviewAudioSearch');
            const { ac_code, ac_name, interview_date, server_id, page = 1, limit = 50 } = req.query;
            // Build search parameters
            const searchParams = {
                page: parseInt(page) || 1,
                limit: parseInt(limit) || 50
            };
            if (ac_code) {
                searchParams.ac_code = parseInt(ac_code);
            }
            if (ac_name) {
                searchParams.ac_name = ac_name;
            }
            if (interview_date) {
                searchParams.interview_date = interview_date;
            }
            if (server_id) {
                searchParams.server_id = parseInt(server_id);
            }
            const result = await this.service.getInterviewAudioRecords(searchParams);
            logger_1.logger.info('Interview audio search results retrieved successfully', {
                recordCount: result.data.length,
                pagination: result.pagination,
                filters: { ac_code, ac_name, interview_date, server_id }
            });
            return response_1.ResponseHelper.success(res, {
                data: result.data,
                pagination: result.pagination,
                filters: result.filters
            }, 'Interview audio search results retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in interview audio search:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve interview audio search results', 500);
        }
    });
}
exports.InterviewAudioController = InterviewAudioController;
