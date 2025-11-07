"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcDetailsService = void 0;
const ac_details_repository_1 = require("@/repositories/ac-details.repository");
const errors_1 = require("@/utils/errors");
const logger_1 = require("@/utils/logger");
class AcDetailsService {
    acDetailsRepository;
    constructor() {
        this.acDetailsRepository = new ac_details_repository_1.AcDetailsRepository();
    }
    /**
     * Get AC details with QC statistics
     */
    async getAcDetails(qcType) {
        logger_1.logger.debug('AC Details Service: Getting AC details', { qcType });
        try {
            // Validate QC type
            if (!qcType || !['audio', 'gps'].includes(qcType)) {
                throw new errors_1.ValidationError('QC type must be either "audio" or "gps"');
            }
            const response = await this.acDetailsRepository.getAcDetails(qcType);
            logger_1.logger.info('AC Details Service: AC details retrieved successfully', {
                qcType,
                total_acs: response.total_acs
            });
            return response;
        }
        catch (error) {
            logger_1.logger.error('AC Details Service: Error getting AC details', { qcType, error });
            throw error;
        }
    }
    /**
     * Get specific AC details by AC code
     */
    async getAcDetailsByCode(acCode, qcType) {
        logger_1.logger.debug('AC Details Service: Getting AC details by code', { acCode, qcType });
        try {
            // Validate inputs
            if (!acCode || acCode <= 0) {
                throw new errors_1.ValidationError('Invalid AC code provided');
            }
            if (!qcType || !['audio', 'gps'].includes(qcType)) {
                throw new errors_1.ValidationError('QC type must be either "audio" or "gps"');
            }
            const acDetails = await this.acDetailsRepository.getAcDetailsByCode(acCode, qcType);
            if (acDetails) {
                logger_1.logger.info('AC Details Service: AC details retrieved successfully', {
                    acCode,
                    qcType,
                    ac_name: acDetails.ac_name
                });
            }
            else {
                logger_1.logger.warn('AC Details Service: AC not found', { acCode, qcType });
            }
            return acDetails;
        }
        catch (error) {
            logger_1.logger.error('AC Details Service: Error getting AC details by code', { acCode, qcType, error });
            throw error;
        }
    }
}
exports.AcDetailsService = AcDetailsService;
