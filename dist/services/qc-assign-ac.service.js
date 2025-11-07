"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QcAssignAcService = void 0;
const qc_assign_ac_repository_1 = require("@/repositories/qc-assign-ac.repository");
const errors_1 = require("@/utils/errors");
const logger_1 = require("@/utils/logger");
class QcAssignAcService {
    qcAssignAcRepository;
    constructor() {
        this.qcAssignAcRepository = new qc_assign_ac_repository_1.QcAssignAcRepository();
    }
    /**
     * Assign AC interviews to QC user
     */
    async assignAcToQc(assignData) {
        logger_1.logger.debug('QC Assign AC Service: Assigning AC to QC user', { assignData });
        try {
            // Validate input
            if (!assignData.qc_id || assignData.qc_id <= 0) {
                throw new errors_1.ValidationError('Invalid QC ID provided');
            }
            if (!assignData.ac_code || assignData.ac_code <= 0) {
                throw new errors_1.ValidationError('Invalid AC code provided');
            }
            const result = await this.qcAssignAcRepository.assignAcToQc(assignData);
            logger_1.logger.info('QC Assign AC Service: Assignment completed', {
                qc_id: assignData.qc_id,
                ac_code: assignData.ac_code,
                success: result.success,
                assigned_count: result.data?.assigned_count
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Service: Error assigning AC to QC user', { assignData, error });
            throw error;
        }
    }
    /**
     * Unassign AC interviews from QC user
     */
    async unassignAcFromQc(unassignData) {
        logger_1.logger.debug('QC Assign AC Service: Unassigning AC from QC user', { unassignData });
        try {
            // Validate input
            if (!unassignData.qc_id || unassignData.qc_id <= 0) {
                throw new errors_1.ValidationError('Valid QC ID is required');
            }
            if (!unassignData.ac_code || unassignData.ac_code <= 0) {
                throw new errors_1.ValidationError('Valid AC code is required');
            }
            const result = await this.qcAssignAcRepository.unassignAcFromQc(unassignData);
            logger_1.logger.info('QC Assign AC Service: AC unassignment completed', {
                qc_id: unassignData.qc_id,
                ac_code: unassignData.ac_code,
                success: result.success,
                unassigned_count: result.data?.unassigned_count
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Service: Error unassigning AC from QC user', { unassignData, error });
            throw error;
        }
    }
    /**
     * Get assignment statistics
     */
    async getAssignmentStats(qc_id, ac_code) {
        try {
            return await this.qcAssignAcRepository.getAssignmentStats(qc_id, ac_code);
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Service: Error getting assignment stats', { qc_id, ac_code, error });
            throw error;
        }
    }
    /**
     * Get QC user interview statistics
     */
    async getQcUserInterviewStatistics(qc_id) {
        logger_1.logger.debug('QC Assign AC Service: Getting QC user interview statistics', { qc_id });
        try {
            // Validate input
            if (!qc_id || qc_id <= 0) {
                throw new errors_1.ValidationError('Invalid QC ID provided');
            }
            const statistics = await this.qcAssignAcRepository.getQcUserInterviewStatistics(qc_id);
            const totalAssigned = statistics.data.reduce((sum, item) => sum + item.total_assigned, 0);
            logger_1.logger.info('QC Assign AC Service: Statistics retrieved successfully', {
                qc_id,
                total_acs: statistics.data.length,
                total_assigned: totalAssigned
            });
            return statistics;
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Service: Error getting QC user interview statistics', { qc_id, error });
            throw error;
        }
    }
    /**
     * Get interview list for QC user with filters and pagination
     */
    async getQcInterviewList(filters) {
        logger_1.logger.debug('QC Assign AC Service: Getting QC interview list', { filters });
        try {
            // Validate QC ID
            if (!filters.qc_id || filters.qc_id <= 0) {
                throw new errors_1.ValidationError('Invalid QC ID provided');
            }
            // Validate audio_qc_status if provided
            if (filters.audio_qc_status !== undefined && ![1, 2, 3].includes(filters.audio_qc_status)) {
                throw new errors_1.ValidationError('Audio QC status must be 1 (Pass), 2 (Fail), or 3 (Pending)');
            }
            // Validate gps_qc_status if provided
            if (filters.gps_qc_status !== undefined && ![1, 2, 3].includes(filters.gps_qc_status)) {
                throw new errors_1.ValidationError('GPS QC status must be 1 (Pass), 2 (Fail), or 3 (Pending)');
            }
            const response = await this.qcAssignAcRepository.getQcInterviewList(filters);
            logger_1.logger.info('QC Assign AC Service: Interview list retrieved successfully', {
                qc_id: filters.qc_id,
                total: response.pagination.total,
                page: response.pagination.page,
                results_count: response.data.length
            });
            return response;
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Service: Error getting QC interview list', { filters, error });
            throw error;
        }
    }
    /**
     * Update interview QC status
     */
    async updateInterviewQcStatus(serverId, updateData) {
        logger_1.logger.debug('QC Assign AC Service: Updating interview QC status', { serverId, updateData });
        try {
            // Validate server ID
            if (!serverId || serverId <= 0) {
                throw new errors_1.ValidationError('Invalid server ID provided');
            }
            // Validate at least one field is provided
            const hasAnyField = Object.keys(updateData).length > 0;
            if (!hasAnyField) {
                throw new errors_1.ValidationError('At least one field must be provided for update');
            }
            // Validate gps_qc_status if provided
            if (updateData.gps_qc_status !== undefined && ![1, 2, 3].includes(updateData.gps_qc_status)) {
                throw new errors_1.ValidationError('GPS QC status must be 1 (Pass), 2 (Fail), or 3 (Pending)');
            }
            const result = await this.qcAssignAcRepository.updateInterviewQcStatus(serverId, updateData);
            logger_1.logger.info('QC Assign AC Service: Interview QC status update completed', {
                serverId,
                success: result.success,
                message: result.message
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Service: Error updating interview QC status', { serverId, updateData, error });
            throw error;
        }
    }
    /**
     * Get interview QC details for verification
     */
    async getInterviewQcDetails(serverId) {
        try {
            return await this.qcAssignAcRepository.getInterviewQcDetails(serverId);
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Service: Error getting interview QC details', { serverId, error });
            throw error;
        }
    }
}
exports.QcAssignAcService = QcAssignAcService;
