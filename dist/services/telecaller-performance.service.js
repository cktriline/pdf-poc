"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelecallerPerformanceService = void 0;
const telecaller_performance_repository_1 = require("../repositories/telecaller-performance.repository");
const logger_1 = require("../utils/logger");
class TelecallerPerformanceService {
    repository;
    constructor() {
        this.repository = new telecaller_performance_repository_1.TelecallerPerformanceRepository();
    }
    /**
     * Get overall performance metrics
     * @param filters - Optional filters for teleform_user_id, ac_code, date range
     * @returns Overall performance metrics
     */
    async getOverallPerformance(filters = {}) {
        try {
            logger_1.logger.info('Getting overall telecaller performance metrics', { filters });
            const metrics = await this.repository.getOverallPerformance(filters);
            logger_1.logger.info('Overall performance metrics retrieved successfully', {
                total_callers: metrics.total_callers,
                successful_interview: metrics.successful_interview,
                number_of_dials: metrics.number_of_dials
            });
            return metrics;
        }
        catch (error) {
            logger_1.logger.error('Error getting overall performance metrics', { filters, error });
            throw error;
        }
    }
    /**
     * Get day-wise performance metrics
     * @param filters - Optional filters for teleform_user_id, ac_code, days
     * @returns Array of day-wise performance metrics
     */
    async getDaywisePerformance(filters = {}) {
        try {
            logger_1.logger.info('Getting day-wise telecaller performance metrics', { filters });
            const daywiseMetrics = await this.repository.getDaywisePerformance(filters);
            logger_1.logger.info('Day-wise performance metrics retrieved successfully', {
                days: daywiseMetrics.length
            });
            return daywiseMetrics;
        }
        catch (error) {
            logger_1.logger.error('Error getting day-wise performance metrics', { filters, error });
            throw error;
        }
    }
}
exports.TelecallerPerformanceService = TelecallerPerformanceService;
