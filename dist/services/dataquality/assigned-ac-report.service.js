"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignedAcReportService = void 0;
const assigned_ac_report_repository_1 = require("../../repositories/dataquality/assigned-ac-report.repository");
const logger_1 = require("../../utils/logger");
class AssignedAcReportService {
    assignedAcReportRepository;
    constructor() {
        this.assignedAcReportRepository = new assigned_ac_report_repository_1.AssignedAcReportRepository();
    }
    async getAssignedAcReport(filters) {
        try {
            logger_1.logger.info('AssignedAcReportService: Getting assigned AC report', { filters });
            const result = await this.assignedAcReportRepository.getAssignedAcReport(filters);
            logger_1.logger.info('AssignedAcReportService: Successfully retrieved assigned AC report', {
                total_records: result.data.length
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Service Error in getAssignedAcReport:', error);
            throw error;
        }
    }
}
exports.AssignedAcReportService = AssignedAcReportService;
