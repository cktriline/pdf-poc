"use strict";
/**
 * QC User Pending Data Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for QC User Pending Data functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.QCUserPendingDataService = void 0;
const qc_user_pending_data_repository_1 = require("../../repositories/dataquality/qc-user-pending-data.repository");
const logger_1 = require("../../utils/logger");
class QCUserPendingDataService {
    qcUserPendingDataRepository;
    constructor() {
        this.qcUserPendingDataRepository = new qc_user_pending_data_repository_1.QCUserPendingDataRepository();
    }
    async getQCUserPendingData(filters) {
        try {
            logger_1.logger.info('QCUserPendingDataService: Getting QC user pending data information', {
                filters: {
                // No filters needed as per MD file - endpoint returns all active QC users
                }
            });
            const result = await this.qcUserPendingDataRepository.getQCUserPendingData(filters);
            logger_1.logger.info('QCUserPendingDataService: Successfully retrieved QC user pending data', {
                totalCount: result.pagination.totalCount,
                returnedCount: result.data.length,
                pagination: result.pagination
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Service Error in getQCUserPendingData:', error);
            throw error;
        }
    }
}
exports.QCUserPendingDataService = QCUserPendingDataService;
