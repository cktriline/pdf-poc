"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcDetailsController = void 0;
const ac_details_service_1 = require("@/services/ac-details.service");
const response_1 = require("@/utils/response");
const errors_1 = require("@/utils/errors");
const logger_1 = require("@/utils/logger");
class AcDetailsController {
    acDetailsService;
    constructor() {
        this.acDetailsService = new ac_details_service_1.AcDetailsService();
    }
    /**
     * Get AC details with QC statistics
     */
    getAcDetails = async (req, res) => {
        try {
            const { qc_type } = req.params;
            if (!qc_type || !['audio', 'gps'].includes(qc_type)) {
                return response_1.ResponseHelper.badRequest(res, 'QC type must be either "audio" or "gps"');
            }
            logger_1.logger.info('AC Details Controller: Getting AC details', {
                qc_type,
                userId: req.user?.id
            });
            const response = await this.acDetailsService.getAcDetails(qc_type);
            logger_1.logger.info('AC Details Controller: AC details retrieved successfully', {
                qc_type,
                total_acs: response.total_acs,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, response.data, `AC details for ${qc_type} QC retrieved successfully`);
        }
        catch (error) {
            logger_1.logger.error('AC Details Controller: Error getting AC details', {
                error,
                qc_type: req.params.qc_type,
                userId: req.user?.id
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            response_1.ResponseHelper.error(res, error);
        }
    };
    /**
     * Get specific AC details by AC code
     */
    getAcDetailsByCode = async (req, res) => {
        try {
            const { qc_type, ac_code } = req.params;
            const parsedAcCode = parseInt(ac_code, 10);
            if (!qc_type || !['audio', 'gps'].includes(qc_type)) {
                return response_1.ResponseHelper.badRequest(res, 'QC type must be either "audio" or "gps"');
            }
            if (isNaN(parsedAcCode) || parsedAcCode <= 0) {
                return response_1.ResponseHelper.badRequest(res, 'Invalid AC code provided');
            }
            logger_1.logger.info('AC Details Controller: Getting AC details by code', {
                qc_type,
                ac_code: parsedAcCode,
                userId: req.user?.id
            });
            const acDetails = await this.acDetailsService.getAcDetailsByCode(parsedAcCode, qc_type);
            if (!acDetails) {
                return response_1.ResponseHelper.notFound(res, `AC with code ${parsedAcCode} not found`);
            }
            logger_1.logger.info('AC Details Controller: AC details retrieved successfully', {
                qc_type,
                ac_code: parsedAcCode,
                ac_name: acDetails.ac_name,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, acDetails, `AC details for ${qc_type} QC retrieved successfully`);
        }
        catch (error) {
            logger_1.logger.error('AC Details Controller: Error getting AC details by code', {
                error,
                qc_type: req.params.qc_type,
                ac_code: req.params.ac_code,
                userId: req.user?.id
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            response_1.ResponseHelper.error(res, error);
        }
    };
}
exports.AcDetailsController = AcDetailsController;
