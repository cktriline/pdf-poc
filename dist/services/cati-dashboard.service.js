"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiDashboardService = void 0;
const cati_dashboard_repository_1 = require("../repositories/cati-dashboard.repository");
const logger_1 = require("../utils/logger");
class CatiDashboardService {
    repository;
    constructor() {
        this.repository = new cati_dashboard_repository_1.CatiDashboardRepository();
    }
    /**
     * Get dashboard metrics with filters
     */
    async getTodayMetrics(teleformUserId, acCode, date, startDate, endDate) {
        try {
            logger_1.logger.info('Getting CATI dashboard metrics', { teleformUserId, acCode, date, startDate, endDate });
            const metrics = await this.repository.getTodayMetrics(teleformUserId, acCode, date, startDate, endDate);
            logger_1.logger.info('Dashboard metrics retrieved successfully', {
                total_callers: metrics.total_callers,
                number_of_dials: metrics.number_of_dials
            });
            return metrics;
        }
        catch (error) {
            logger_1.logger.error('Error getting dashboard metrics:', { error });
            throw error;
        }
    }
}
exports.CatiDashboardService = CatiDashboardService;
