"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiAcProgressReportController = void 0;
const cati_ac_progress_report_service_1 = require("../services/cati-ac-progress-report.service");
const response_1 = require("../utils/response");
const messages_1 = require("../constants/messages");
const logger_1 = require("../utils/logger");
class CatiAcProgressReportController {
    service;
    constructor() {
        this.service = new cati_ac_progress_report_service_1.CatiAcProgressReportService();
    }
    /**
     * GET /api/cati/ac-progress-report
     * Get CATI AC progress report with optional filters
     */
    getCatiAcProgressReport = async (req, res, next) => {
        try {
            const filters = {
                ac_code: req.query.ac_code ? Number(req.query.ac_code) : undefined,
                ac_name: req.query.ac_name,
                date: req.query.date,
                start_date: req.query.start_date,
                end_date: req.query.end_date
            };
            logger_1.logger.info('Getting CATI AC progress report', {
                userId: req.user?.id,
                filters
            });
            const progressReports = await this.service.getCatiAcProgressReport(filters);
            response_1.ResponseHelper.success(res, progressReports, 'CATI AC progress report retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getCatiAcProgressReport:', {
                error,
                query: req.query,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * GET /api/cati/ac-progress-report/all
     * Get all CATI AC progress report without parameters
     */
    getAllCatiAcProgressReport = async (req, res, next) => {
        try {
            logger_1.logger.info('Getting all CATI AC progress report', {
                userId: req.user?.id
            });
            const progressReports = await this.service.getAllCatiAcProgressReport();
            response_1.ResponseHelper.success(res, progressReports, 'All CATI AC progress report retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getAllCatiAcProgressReport:', {
                error,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
}
exports.CatiAcProgressReportController = CatiAcProgressReportController;
