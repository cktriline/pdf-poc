"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAcWiseReport = void 0;
const ac_wise_report_service_1 = require("../../services/dataquality/ac-wise-report.service");
const response_1 = require("../../utils/response");
const logger_1 = require("../../utils/logger");
/**
 * @swagger
 * tags:
 *   name: AC Wise Report
 *   description: AC wise report and statistics APIs
 *
 * /api/report/acwisereport:
 *   get:
 *     summary: Get AC wise report and statistics
 *     description: Retrieve comprehensive statistics for Assembly Constituencies (ACs) including sample targets, QC assignments, completion status, and interview statistics. This endpoint shows detailed AC-wise progress including total sample, QC allocations, completed interviews, accepted interviews, rejected interviews, and under QC status.
 *     tags: [AC Wise Report]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: AC wise report retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           ac_code:
 *                             type: integer
 *                             description: Assembly Constituency code
 *                             example: 123
 *                           ac_name:
 *                             type: string
 *                             description: Assembly Constituency name
 *                             example: "Sample AC"
 *                           district_code:
 *                             type: integer
 *                             description: District code
 *                             example: 456
 *                           district_name:
 *                             type: string
 *                             description: District name
 *                             example: "Sample District"
 *                           pc_code:
 *                             type: integer
 *                             description: Parliamentary Constituency code
 *                             example: 789
 *                           pc_name:
 *                             type: string
 *                             description: Parliamentary Constituency name
 *                             example: "Sample PC"
 *                           agency_id:
 *                             type: integer
 *                             description: Agency ID
 *                             example: 1
 *                           agency:
 *                             type: object
 *                             properties:
 *                               id:
 *                                 type: integer
 *                                 description: Agency ID
 *                                 example: 1
 *                               agency_name:
 *                                 type: string
 *                                 description: Agency name
 *                                 example: "Sample Agency"
 *                           acsample:
 *                             type: integer
 *                             description: Target sample size for AC
 *                             example: 190
 *                           QcCount:
 *                             type: integer
 *                             description: Total QC assignments made
 *                             example: 150
 *                           complete:
 *                             type: integer
 *                             description: Completed interviews count (status = 60)
 *                             example: 120
 *                           achieved:
 *                             type: integer
 *                             description: Accepted interviews count (audio_qc_status = 1)
 *                             example: 100
 *                           reject:
 *                             type: integer
 *                             description: Rejected interviews count (audio_qc_status = 2)
 *                             example: 20
 *                           underqc:
 *                             type: integer
 *                             description: Interviews currently under QC (status = 40)
 *                             example: 30
 *                           checker:
 *                             type: string
 *                             description: Comma-separated QC user IDs assigned
 *                             example: "101, 102, 103"
 *                     pagination:
 *                       type: object
 *                       properties:
 *                         page:
 *                           type: integer
 *                           example: 1
 *                         pageSize:
 *                           type: integer
 *                           example: 20
 *                         totalCount:
 *                           type: integer
 *                           example: 50
 *                         pageCount:
 *                           type: integer
 *                           example: 3
 *                 message:
 *                   type: string
 *                   example: "AC wise report retrieved successfully"
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getAcWiseReport = async (req, res) => {
    try {
        const userId = req.user?.id || 'unknown';
        logger_1.logger.info('AcWiseReportController: Fetching AC wise report', { userId });
        const acWiseReportService = new ac_wise_report_service_1.AcWiseReportService();
        const result = await acWiseReportService.getAcWiseReport();
        logger_1.logger.info('AcWiseReportController: Successfully retrieved AC wise report', {
            userId,
            total_records: result.data.length,
            pagination: result.pagination
        });
        response_1.ResponseHelper.success(res, result, 'AC wise report retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('AcWiseReportController: Error fetching AC wise report:', {
            error: error instanceof Error ? error.message : 'Unknown error',
            userId: req.user?.id || 'unknown'
        });
        response_1.ResponseHelper.internalError(res, 'Failed to retrieve AC wise report');
    }
};
exports.getAcWiseReport = getAcWiseReport;
