"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcWiseReportService = void 0;
const ac_wise_report_repository_1 = require("../../repositories/dataquality/ac-wise-report.repository");
const logger_1 = require("../../utils/logger");
class AcWiseReportService {
    acWiseReportRepository;
    constructor() {
        this.acWiseReportRepository = new ac_wise_report_repository_1.AcWiseReportRepository();
    }
    async getAcWiseReport() {
        try {
            logger_1.logger.info('AcWiseReportService: Getting AC wise report information');
            const result = await this.acWiseReportRepository.getAcWiseReport();
            logger_1.logger.info('AcWiseReportService: Successfully retrieved AC wise report', {
                total_records: result.data.length,
                pagination: result.pagination
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Service Error in getAcWiseReport:', error);
            throw error;
        }
    }
}
exports.AcWiseReportService = AcWiseReportService;
