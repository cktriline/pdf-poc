"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiAcProgressReportService = void 0;
const cati_ac_progress_report_repository_1 = require("../repositories/cati-ac-progress-report.repository");
const logger_1 = require("../utils/logger");
class CatiAcProgressReportService {
    repository;
    constructor() {
        this.repository = new cati_ac_progress_report_repository_1.CatiAcProgressReportRepository();
    }
    /**
     * Get CATI AC progress report with filters
     * @param filters - Optional filters for ac_code, ac_name, date range
     * @returns Array of AC progress reports
     */
    async getCatiAcProgressReport(filters = {}) {
        try {
            logger_1.logger.info('Getting CATI AC progress report', { filters });
            const progressReports = await this.repository.getCatiAcProgressReport(filters);
            logger_1.logger.info('CATI AC progress report retrieved successfully', {
                total_ac: progressReports.length,
                total_call_attempts: progressReports.reduce((sum, report) => sum + report.call_attempt, 0),
                total_call_connected: progressReports.reduce((sum, report) => sum + report.call_connected, 0)
            });
            return progressReports;
        }
        catch (error) {
            logger_1.logger.error('Error getting CATI AC progress report', { filters, error });
            throw error;
        }
    }
    /**
     * Get all CATI AC progress report without parameters
     * @returns Array of all AC progress reports
     */
    async getAllCatiAcProgressReport() {
        try {
            logger_1.logger.info('Getting all CATI AC progress report');
            const progressReports = await this.repository.getAllCatiAcProgressReport();
            logger_1.logger.info('All CATI AC progress report retrieved successfully', {
                total_ac: progressReports.length,
                total_call_attempts: progressReports.reduce((sum, report) => sum + report.call_attempt, 0),
                total_call_connected: progressReports.reduce((sum, report) => sum + report.call_connected, 0)
            });
            return progressReports;
        }
        catch (error) {
            logger_1.logger.error('Error getting all CATI AC progress report', { error });
            throw error;
        }
    }
}
exports.CatiAcProgressReportService = CatiAcProgressReportService;
