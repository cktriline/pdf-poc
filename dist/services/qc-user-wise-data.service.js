"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QcUserWiseDataService = void 0;
const qc_user_wise_data_repository_1 = require("@/repositories/qc-user-wise-data.repository");
const logger_1 = require("@/utils/logger");
class QcUserWiseDataService {
    qcUserWiseDataRepository;
    constructor() {
        this.qcUserWiseDataRepository = new qc_user_wise_data_repository_1.QcUserWiseDataRepository();
    }
    /**
     * Get QC user wise data
     */
    async getQcUserWiseData(filters) {
        logger_1.logger.debug('QC User Wise Data Service: Getting QC user wise data', { filters });
        try {
            const data = await this.qcUserWiseDataRepository.getQcUserWiseData(filters);
            logger_1.logger.info('QC User Wise Data Service: Data retrieved successfully', {
                total_qc_users: data.length,
                filters
            });
            return data;
        }
        catch (error) {
            logger_1.logger.error('QC User Wise Data Service: Error getting data', { filters, error });
            throw error;
        }
    }
}
exports.QcUserWiseDataService = QcUserWiseDataService;
