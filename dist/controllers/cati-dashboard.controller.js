"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiDashboardController = void 0;
const cati_dashboard_service_1 = require("../services/cati-dashboard.service");
const response_1 = require("../utils/response");
const logger_1 = require("../utils/logger");
class CatiDashboardController {
    service;
    constructor() {
        this.service = new cati_dashboard_service_1.CatiDashboardService();
    }
    /**
     * GET /api/cati/dashboard
     * Get today's CATI dashboard metrics
     */
    getTodayMetrics = async (req, res, next) => {
        try {
            const { teleform_user_id, ac_code, date, start_date, end_date } = req.query;
            logger_1.logger.info('Getting CATI dashboard metrics', {
                teleform_user_id,
                ac_code,
                date,
                start_date,
                end_date,
                userId: req.user?.id
            });
            const metrics = await this.service.getTodayMetrics(teleform_user_id ? parseInt(String(teleform_user_id), 10) : undefined, ac_code ? parseInt(String(ac_code), 10) : undefined, date, start_date, end_date);
            response_1.ResponseHelper.success(res, metrics, 'Dashboard metrics retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getTodayMetrics:', {
                error,
                userId: req.user?.id
            });
            next(error);
        }
    };
}
exports.CatiDashboardController = CatiDashboardController;
