"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelecallerSummaryService = void 0;
const telecaller_summary_repository_1 = require("@/repositories/telecaller-summary.repository");
const logger_1 = require("@/utils/logger");
class TelecallerSummaryService {
    repository;
    constructor(repository) {
        this.repository = repository || new telecaller_summary_repository_1.TelecallerSummaryRepository();
    }
    /**
     * Get telecaller summary list with validation
     */
    async getTelecallerSummary(filters) {
        logger_1.logger.debug('Service: Getting telecaller summary list', { filters });
        try {
            // Validate date range
            if (filters.date_from && filters.date_to) {
                const fromDate = new Date(filters.date_from);
                const toDate = new Date(filters.date_to);
                if (fromDate > toDate) {
                    throw new Error('date_from cannot be greater than date_to');
                }
            }
            const summary = await this.repository.getTelecallerSummary(filters);
            logger_1.logger.debug('Service: Telecaller summary list retrieved', {
                count: summary.data.length,
                total: summary.pagination.total
            });
            return summary;
        }
        catch (error) {
            logger_1.logger.error('Service: Error getting telecaller summary list', { filters, error });
            throw error;
        }
    }
}
exports.TelecallerSummaryService = TelecallerSummaryService;
