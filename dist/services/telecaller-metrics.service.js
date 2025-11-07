"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelecallerMetricsService = void 0;
const telecaller_metrics_repository_1 = require("@/repositories/telecaller-metrics.repository");
const logger_1 = require("@/utils/logger");
class TelecallerMetricsService {
    repository;
    constructor(repository) {
        this.repository = repository || new telecaller_metrics_repository_1.TelecallerMetricsRepository();
    }
    /**
     * Get telecaller metrics with validation
     */
    async getTelecallerMetrics(filters) {
        logger_1.logger.debug('Service: Getting telecaller metrics', { filters });
        try {
            // Validate date range
            if (filters.date_from && filters.date_to) {
                const fromDate = new Date(filters.date_from);
                const toDate = new Date(filters.date_to);
                if (fromDate > toDate) {
                    throw new Error('date_from cannot be greater than date_to');
                }
            }
            const metrics = await this.repository.getTelecallerMetrics(filters);
            logger_1.logger.debug('Service: Telecaller metrics retrieved', {
                total_callers: metrics.caller_performance.total_callers
            });
            return metrics;
        }
        catch (error) {
            logger_1.logger.error('Service: Error getting telecaller metrics', { filters, error });
            throw error;
        }
    }
}
exports.TelecallerMetricsService = TelecallerMetricsService;
