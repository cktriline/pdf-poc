"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QcAssignAcController = void 0;
const qc_assign_ac_service_1 = require("@/services/qc-assign-ac.service");
const response_1 = require("@/utils/response");
const errors_1 = require("@/utils/errors");
const logger_1 = require("@/utils/logger");
class QcAssignAcController {
    qcAssignAcService;
    constructor() {
        this.qcAssignAcService = new qc_assign_ac_service_1.QcAssignAcService();
    }
    /**
     * Assign AC interviews to QC user
     */
    assignAcToQc = async (req, res) => {
        try {
            logger_1.logger.info('QC Assign AC Controller: Assigning AC to QC user', { body: req.body });
            const assignData = {
                qc_id: req.body.qc_id,
                ac_code: req.body.ac_code
            };
            const result = await this.qcAssignAcService.assignAcToQc(assignData);
            if (result.success) {
                logger_1.logger.info('QC Assign AC Controller: Assignment successful', {
                    qc_id: assignData.qc_id,
                    ac_code: assignData.ac_code,
                    assigned_count: result.data?.assigned_count
                });
                response_1.ResponseHelper.success(res, result.data, result.message);
            }
            else {
                logger_1.logger.warn('QC Assign AC Controller: Assignment failed', {
                    qc_id: assignData.qc_id,
                    ac_code: assignData.ac_code,
                    message: result.message
                });
                response_1.ResponseHelper.badRequest(res, result.message);
            }
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Controller: Error assigning AC to QC user', {
                error,
                body: req.body
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            response_1.ResponseHelper.error(res, error);
        }
    };
    /**
     * Unassign AC interviews from QC user
     */
    unassignAcFromQc = async (req, res) => {
        try {
            const unassignData = {
                qc_id: req.body.qc_id,
                ac_code: req.body.ac_code
            };
            logger_1.logger.info('QC Assign AC Controller: Unassigning AC from QC user', {
                unassignData
            });
            const result = await this.qcAssignAcService.unassignAcFromQc(unassignData);
            if (result.success) {
                logger_1.logger.info('QC Assign AC Controller: AC unassigned successfully', {
                    qc_id: unassignData.qc_id,
                    ac_code: unassignData.ac_code,
                    unassigned_count: result.data?.unassigned_count
                });
                response_1.ResponseHelper.success(res, result.data, result.message);
            }
            else {
                logger_1.logger.warn('QC Assign AC Controller: AC unassignment failed', {
                    qc_id: unassignData.qc_id,
                    ac_code: unassignData.ac_code,
                    message: result.message
                });
                response_1.ResponseHelper.badRequest(res, result.message);
            }
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Controller: Error unassigning AC from QC user', {
                error,
                body: req.body
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            response_1.ResponseHelper.error(res, error);
        }
    };
    /**
     * Get QC user interview statistics
     */
    getQcUserStatistics = async (req, res) => {
        try {
            const { qc_id } = req.params;
            const parsedQcId = parseInt(qc_id, 10);
            if (isNaN(parsedQcId) || parsedQcId <= 0) {
                return response_1.ResponseHelper.badRequest(res, 'Invalid QC ID provided');
            }
            logger_1.logger.info('QC Assign AC Controller: Getting QC user interview statistics', {
                qc_id: parsedQcId,
                userId: req.user?.id
            });
            const statistics = await this.qcAssignAcService.getQcUserInterviewStatistics(parsedQcId);
            logger_1.logger.info('QC Assign AC Controller: Statistics retrieved successfully', {
                qc_id: parsedQcId,
                total_acs: statistics.data.length,
                userId: req.user?.id
            });
            // Return just the data array as requested
            response_1.ResponseHelper.success(res, statistics.data, 'QC user interview statistics retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Controller: Error getting QC user interview statistics', {
                error,
                qc_id: req.params.qc_id,
                userId: req.user?.id
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            response_1.ResponseHelper.error(res, error);
        }
    };
    /**
     * Get interview list for QC user with filters
     */
    getQcInterviewList = async (req, res) => {
        try {
            const { qc_id } = req.params;
            const parsedQcId = parseInt(qc_id, 10);
            if (isNaN(parsedQcId) || parsedQcId <= 0) {
                return response_1.ResponseHelper.badRequest(res, 'Invalid QC ID provided');
            }
            const filters = {
                qc_id: parsedQcId,
                audio_qc_status: req.query.audio_qc_status ? parseInt(req.query.audio_qc_status) : undefined,
                gps_qc_status: req.query.gps_qc_status ? parseInt(req.query.gps_qc_status) : undefined,
                page: req.query.page ? parseInt(req.query.page) : 1,
                limit: req.query.limit ? parseInt(req.query.limit) : 10
            };
            logger_1.logger.info('QC Assign AC Controller: Getting QC interview list', {
                qc_id: parsedQcId,
                filters,
                userId: req.user?.id
            });
            const response = await this.qcAssignAcService.getQcInterviewList(filters);
            logger_1.logger.info('QC Assign AC Controller: Interview list retrieved successfully', {
                qc_id: parsedQcId,
                total: response.pagination.total,
                page: response.pagination.page,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, response.data, 'QC interview list retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Controller: Error getting QC interview list', {
                error,
                qc_id: req.params.qc_id,
                query: req.query,
                userId: req.user?.id
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            response_1.ResponseHelper.error(res, error);
        }
    };
    /**
     * Update interview QC status
     */
    updateInterviewQcStatus = async (req, res) => {
        try {
            const { server_id } = req.params;
            const parsedServerId = parseInt(server_id, 10);
            if (isNaN(parsedServerId) || parsedServerId <= 0) {
                return response_1.ResponseHelper.badRequest(res, 'Invalid server ID provided');
            }
            const updateData = {
                audio_qc_status: req.body.audio_qc_status,
                gps_qc_status: req.body.gps_qc_status,
                audio_qc_rejection_level: req.body.audio_qc_rejection_level,
                audio_qc_assigned_date: req.body.audio_qc_assigned_date,
                qc_audio_status: req.body.qc_audio_status,
                qc_q2: req.body.qc_q2,
                qc_q3: req.body.qc_q3,
                qc_q4: req.body.qc_q4,
                qc_q5: req.body.qc_q5,
                qc_q6: req.body.qc_q6,
                qc_q7: req.body.qc_q7,
                qc_q8: req.body.qc_q8,
                audio_qc_complete_date: req.body.audio_qc_complete_date
            };
            logger_1.logger.info('QC Assign AC Controller: Updating interview QC status', {
                server_id: parsedServerId,
                updateData
            });
            const result = await this.qcAssignAcService.updateInterviewQcStatus(parsedServerId, updateData);
            if (result.success) {
                logger_1.logger.info('QC Assign AC Controller: Interview QC status updated successfully', {
                    server_id: parsedServerId,
                    audio_qc_status: updateData.audio_qc_status,
                    gps_qc_status: updateData.gps_qc_status
                });
                response_1.ResponseHelper.success(res, result.data, result.message);
            }
            else {
                logger_1.logger.warn('QC Assign AC Controller: Interview QC status update failed', {
                    server_id: parsedServerId,
                    message: result.message
                });
                response_1.ResponseHelper.badRequest(res, result.message);
            }
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Controller: Error updating interview QC status', {
                error,
                server_id: req.params.server_id,
                body: req.body
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            response_1.ResponseHelper.error(res, error);
        }
    };
    /**
     * Get interview QC details for verification
     */
    getInterviewQcDetails = async (req, res) => {
        try {
            const { server_id } = req.params;
            const parsedServerId = parseInt(server_id, 10);
            if (isNaN(parsedServerId) || parsedServerId <= 0) {
                return response_1.ResponseHelper.badRequest(res, 'Invalid server ID provided');
            }
            const details = await this.qcAssignAcService.getInterviewQcDetails(parsedServerId);
            if (!details) {
                return response_1.ResponseHelper.notFound(res, 'Interview not found');
            }
            response_1.ResponseHelper.success(res, details, 'Interview QC details retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('QC Assign AC Controller: Error fetching interview QC details', {
                error,
                server_id: req.params.server_id
            });
            response_1.ResponseHelper.error(res, error);
        }
    };
}
exports.QcAssignAcController = QcAssignAcController;
