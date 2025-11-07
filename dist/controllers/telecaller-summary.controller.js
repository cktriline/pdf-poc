"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelecallerSummaryController = void 0;
const telecaller_summary_service_1 = require("@/services/telecaller-summary.service");
const response_1 = require("@/utils/response");
const logger_1 = require("@/utils/logger");
class TelecallerSummaryController {
    service;
    constructor(service) {
        this.service = service || new telecaller_summary_service_1.TelecallerSummaryService();
    }
    /**
     * Get telecaller summary list
     * GET /api/cati/telecaller-summary
     */
    getTelecallerSummary = async (req, res, next) => {
        try {
            logger_1.logger.info('Get telecaller summary list request received', {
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
            const summary = await this.service.getTelecallerSummary(filters);
            logger_1.logger.info('Telecaller summary list retrieved successfully', {
                count: summary.data.length,
                total: summary.pagination.total,
                page: summary.pagination.page,
                userId: req.user?.id
            });
            response_1.ResponseHelper.successWithPagination(res, summary.data, {
                page: summary.pagination.page,
                limit: summary.pagination.limit,
                total: summary.pagination.total,
            }, 'Telecaller summary list retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving telecaller summary list', {
                error: error.message,
                query: req.query,
                userId: req.user?.id
            });
            next(error);
        }
    };
}
exports.TelecallerSummaryController = TelecallerSummaryController;
