"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelecallerMetricsController = void 0;
const telecaller_metrics_service_1 = require("@/services/telecaller-metrics.service");
const response_1 = require("@/utils/response");
const logger_1 = require("@/utils/logger");
class TelecallerMetricsController {
    service;
    constructor(service) {
        this.service = service || new telecaller_metrics_service_1.TelecallerMetricsService();
    }
    /**
     * Get telecaller metrics
     * GET /api/cati/telecaller-metrics
     */
    getTelecallerMetrics = async (req, res, next) => {
        try {
            logger_1.logger.info('Get telecaller metrics request received', {
                query: req.query,
                userId: req.user?.id
            });
            const filters = {
                ac_code: req.query.ac_code ? parseInt(req.query.ac_code) : undefined,
                teleform_user_id: req.query.teleform_user_id ? parseInt(req.query.teleform_user_id) : undefined,
                status: req.query.status !== undefined ? parseInt(req.query.status) : undefined,
                date_from: req.query.date_from,
                date_to: req.query.date_to,
                page: req.query.page ? parseInt(req.query.page) : 1,
                limit: req.query.limit ? parseInt(req.query.limit) : 20,
            };
            const metrics = await this.service.getTelecallerMetrics(filters);
            logger_1.logger.info('Telecaller metrics retrieved successfully', {
                total_callers: metrics.caller_performance.total_callers,
                total_dials: metrics.caller_performance.number_of_dials_attempted,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, metrics, 'Telecaller metrics retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving telecaller metrics', {
                error: error.message,
                query: req.query,
                userId: req.user?.id
            });
            next(error);
        }
    };
}
exports.TelecallerMetricsController = TelecallerMetricsController;
