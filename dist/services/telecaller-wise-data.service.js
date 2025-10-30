"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelecallerWiseDataService = void 0;
const telecaller_wise_data_repository_1 = require("../repositories/telecaller-wise-data.repository");
const logger_1 = require("../utils/logger");
class TelecallerWiseDataService {
    repository;
    constructor() {
        this.repository = new telecaller_wise_data_repository_1.TelecallerWiseDataRepository();
    }
    /**
     * Get telecaller-wise performance data
     * @param filters - Optional filters for ac_code, teleform_user_id, date range, pagination
     * @returns Telecaller-wise performance metrics with pagination
     */
    async getTelecallerWiseData(filters = {}) {
        try {
            logger_1.logger.info('Getting telecaller-wise performance data', { filters });
            const response = await this.repository.getTelecallerWiseData(filters);
            logger_1.logger.info('Telecaller-wise data retrieved successfully', {
                count: response.data.length,
                total: response.pagination.total,
                page: response.pagination.page
            });
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error getting telecaller-wise data', { filters, error });
            throw error;
        }
    }
}
exports.TelecallerWiseDataService = TelecallerWiseDataService;
