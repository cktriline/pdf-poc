"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelecallerWiseDataController = void 0;
const telecaller_wise_data_service_1 = require("../services/telecaller-wise-data.service");
const response_1 = require("../utils/response");
const logger_1 = require("../utils/logger");
class TelecallerWiseDataController {
    service;
    constructor() {
        this.service = new telecaller_wise_data_service_1.TelecallerWiseDataService();
    }
    /**
     * GET /api/cati/telecaller-wise-data
     * Get telecaller-wise performance data with call reports integration
     */
    getTelecallerWiseData = async (req, res, next) => {
        try {
            const filters = {
                ac_code: req.query.ac_code ? Number(req.query.ac_code) : undefined,
                teleform_user_id: req.query.teleform_user_id ? Number(req.query.teleform_user_id) : undefined,
                date: req.query.date,
                date_from: req.query.date_from,
                date_to: req.query.date_to,
                page: req.query.page ? Number(req.query.page) : 1,
                limit: req.query.limit ? Number(req.query.limit) : 20,
            };
            logger_1.logger.info('Getting telecaller-wise data', {
                userId: req.user?.id,
                filters
            });
            const response = await this.service.getTelecallerWiseData(filters);
            response_1.ResponseHelper.success(res, response, 'Telecaller-wise data retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getTelecallerWiseData:', {
                error,
                query: req.query,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, 'Failed to retrieve telecaller-wise data');
        }
    };
}
exports.TelecallerWiseDataController = TelecallerWiseDataController;
