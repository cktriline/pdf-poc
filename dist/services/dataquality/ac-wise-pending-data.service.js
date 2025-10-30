"use strict";
/**
 * AC-wise Pending Data Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for AC-wise Pending Data functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ACWisePendingDataService = void 0;
const ac_wise_pending_data_repository_1 = require("../../repositories/dataquality/ac-wise-pending-data.repository");
const logger_1 = require("../../utils/logger");
class ACWisePendingDataService {
    acWisePendingDataRepository;
    constructor() {
        this.acWisePendingDataRepository = new ac_wise_pending_data_repository_1.ACWisePendingDataRepository();
    }
    async getACWisePendingData(filters) {
        try {
            logger_1.logger.info('ACWisePendingDataService: Getting AC-wise pending data information', {
                filters: {
                // No filters needed as per MD file - endpoint returns all ACs with pending interviews
                }
            });
            const result = await this.acWisePendingDataRepository.getACWisePendingData(filters);
            logger_1.logger.info('ACWisePendingDataService: Successfully retrieved AC-wise pending data', {
                totalCount: result.data.length,
                returnedCount: result.data.length
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Service Error in getACWisePendingData:', error);
            throw error;
        }
    }
}
exports.ACWisePendingDataService = ACWisePendingDataService;
