"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelecallerPerformanceController = void 0;
const telecaller_performance_service_1 = require("../services/telecaller-performance.service");
const response_1 = require("../utils/response");
const messages_1 = require("../constants/messages");
const logger_1 = require("../utils/logger");
class TelecallerPerformanceController {
    service;
    constructor() {
        this.service = new telecaller_performance_service_1.TelecallerPerformanceService();
    }
    /**
     * GET /api/cati/telecaller-performance
     * Get overall telecaller performance metrics
     */
    getOverallPerformance = async (req, res, next) => {
        try {
            const filters = {
                teleform_user_id: req.query.teleform_user_id ? Number(req.query.teleform_user_id) : undefined,
                ac_code: req.query.ac_code ? Number(req.query.ac_code) : undefined,
                filter: req.query.filter,
                date: req.query.date,
                start_date: req.query.start_date,
                end_date: req.query.end_date
            };
            logger_1.logger.info('Getting overall telecaller performance', {
                userId: req.user?.id,
                filters
            });
            const metrics = await this.service.getOverallPerformance(filters);
            response_1.ResponseHelper.success(res, metrics, 'Performance metrics retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getOverallPerformance:', {
                error,
                query: req.query,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * GET /api/cati/telecaller-performance/daywise
     * Get day-wise telecaller performance metrics
     */
    getDaywisePerformance = async (req, res, next) => {
        try {
            const filters = {
                teleform_user_id: req.query.teleform_user_id ? Number(req.query.teleform_user_id) : undefined,
                ac_code: req.query.ac_code ? Number(req.query.ac_code) : undefined,
                days: req.query.days ? Number(req.query.days) : 7,
                start_date: req.query.start_date,
                end_date: req.query.end_date
            };
            logger_1.logger.info('Getting day-wise telecaller performance', {
                userId: req.user?.id,
                filters
            });
            const daywiseMetrics = await this.service.getDaywisePerformance(filters);
            response_1.ResponseHelper.success(res, daywiseMetrics, 'Day-wise performance metrics retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getDaywisePerformance:', {
                error,
                query: req.query,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
}
exports.TelecallerPerformanceController = TelecallerPerformanceController;
