"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiSurveyAssignmentController = void 0;
const cati_survey_assignment_service_1 = require("@/services/cati-survey-assignment.service");
const response_1 = require("@/utils/response");
const logger_1 = require("@/utils/logger");
const cati_survey_dto_1 = require("@/dto/cati-survey.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const errors_1 = require("@/utils/errors");
/**
 * Controller for CATI Survey Assignment operations
 */
class CatiSurveyAssignmentController {
    service;
    constructor() {
        this.service = new cati_survey_assignment_service_1.CatiSurveyAssignmentService();
    }
    /**
     * Assign data to telecaller for calling survey
     * POST /api/cati/assign-data
     */
    assignDataToTelecaller = async (req, res) => {
        try {
            logger_1.logger.info('CATI survey assignment request received', {
                body: req.body,
                userId: req.user?.id
            });
            // Validate request body
            const dto = (0, class_transformer_1.plainToInstance)(cati_survey_dto_1.CatiSurveyAssignmentDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                logger_1.logger.error('DTO validation failed in assignDataToTelecaller', {
                    body: req.body,
                    dto,
                    errors: errors.map(e => ({
                        property: e.property,
                        value: e.value,
                        constraints: e.constraints
                    }))
                });
                response_1.ResponseHelper.validationError(res, 'Validation failed', errors);
                return;
            }
            // Perform assignment
            const assignmentResult = await this.service.assignDataToTelecaller({
                teleform_user_id: dto.teleform_user_id,
                ac_code: dto.ac_code
            });
            logger_1.logger.info('CATI survey assignment completed successfully', {
                teleformUserId: dto.teleform_user_id,
                acCode: dto.ac_code,
                assignedCount: assignmentResult.assigned_count,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, assignmentResult, 'Data assigned to telecaller successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in assignDataToTelecaller:', {
                error,
                errorName: error?.name,
                errorMessage: error?.message,
                errorStatusCode: error?.statusCode,
                body: req.body,
                userId: req.user?.id
            });
            // Handle validation errors specifically
            if (error?.name === 'ValidationError') {
                response_1.ResponseHelper.validationError(res, error.message || 'Validation failed');
                return;
            }
            // Handle not found errors
            if (error?.name === 'NotFoundError') {
                response_1.ResponseHelper.notFound(res, error.message);
                return;
            }
            response_1.ResponseHelper.internalError(res, error instanceof Error ? error.message : 'Internal server error');
        }
    };
    /**
     * Get assignment statistics
     * GET /api/cati/assignment-stats/:acCode/:teleformUserId
     */
    getAssignmentStatistics = async (req, res) => {
        try {
            const { acCode, teleformUserId } = req.params;
            logger_1.logger.info('Getting assignment statistics request', {
                acCode,
                teleformUserId,
                userId: req.user?.id
            });
            if (!acCode || !teleformUserId) {
                response_1.ResponseHelper.badRequest(res, 'AC code and teleform user ID are required');
                return;
            }
            const acCodeNumber = parseInt(acCode);
            const teleformUserIdNumber = parseInt(teleformUserId);
            if (isNaN(acCodeNumber) || isNaN(teleformUserIdNumber)) {
                response_1.ResponseHelper.badRequest(res, 'AC code and teleform user ID must be valid numbers');
                return;
            }
            const stats = await this.service.getAssignmentStatistics(acCodeNumber, teleformUserIdNumber);
            response_1.ResponseHelper.success(res, stats, 'Assignment statistics retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getAssignmentStatistics:', {
                error,
                params: req.params,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, error instanceof Error ? error.message : 'Internal server error');
        }
    };
    /**
     * Get telecaller assignment history
     * GET /api/cati/assignment-history/:teleformUserId
     */
    getTelecallerAssignmentHistory = async (req, res) => {
        try {
            const { teleformUserId } = req.params;
            const { limit = 50 } = req.query;
            logger_1.logger.info('Getting telecaller assignment history request', {
                teleformUserId,
                limit,
                userId: req.user?.id
            });
            if (!teleformUserId) {
                response_1.ResponseHelper.badRequest(res, 'Teleform user ID is required');
                return;
            }
            const teleformUserIdNumber = parseInt(teleformUserId);
            const limitNumber = parseInt(limit) || 50;
            if (isNaN(teleformUserIdNumber)) {
                response_1.ResponseHelper.badRequest(res, 'Teleform user ID must be a valid number');
                return;
            }
            if (limitNumber < 1 || limitNumber > 100) {
                response_1.ResponseHelper.badRequest(res, 'Limit must be between 1 and 100');
                return;
            }
            const history = await this.service.getTelecallerAssignmentHistory(teleformUserIdNumber, limitNumber);
            response_1.ResponseHelper.success(res, history, 'Telecaller assignment history retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getTelecallerAssignmentHistory:', {
                error,
                params: req.params,
                query: req.query,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, error instanceof Error ? error.message : 'Internal server error');
        }
    };
    /**
     * Check available data for AC
     * GET /api/cati/available-data/:acCode
     */
    checkAvailableDataForAc = async (req, res) => {
        try {
            const { acCode } = req.params;
            logger_1.logger.info('Checking available data for AC request', {
                acCode,
                userId: req.user?.id
            });
            if (!acCode) {
                response_1.ResponseHelper.badRequest(res, 'AC code is required');
                return;
            }
            const acCodeNumber = parseInt(acCode);
            if (isNaN(acCodeNumber)) {
                response_1.ResponseHelper.badRequest(res, 'AC code must be a valid number');
                return;
            }
            const availableData = await this.service.checkAvailableDataForAc(acCodeNumber);
            response_1.ResponseHelper.success(res, availableData, 'Available data check completed successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in checkAvailableDataForAc:', {
                error,
                params: req.params,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, error instanceof Error ? error.message : 'Internal server error');
        }
    };
    /**
     * Validate assignment request
     * POST /api/cati/validate-assignment
     */
    validateAssignmentRequest = async (req, res) => {
        try {
            logger_1.logger.info('Validating assignment request', {
                body: req.body,
                userId: req.user?.id
            });
            // Validate request body
            const dto = (0, class_transformer_1.plainToInstance)(cati_survey_dto_1.CatiSurveyAssignmentDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                response_1.ResponseHelper.validationError(res, 'Validation failed', errors);
                return;
            }
            // Perform validation
            const validationResult = await this.service.validateAssignmentRequest({
                teleform_user_id: dto.teleform_user_id,
                ac_code: dto.ac_code
            });
            response_1.ResponseHelper.success(res, validationResult, 'Assignment validation completed');
        }
        catch (error) {
            logger_1.logger.error('Error in validateAssignmentRequest:', {
                error,
                body: req.body,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, error instanceof Error ? error.message : 'Internal server error');
        }
    };
    /**
     * Unassign data from telecaller
     * POST /api/cati/unassign-data
     */
    unassignDataFromTelecaller = async (req, res) => {
        try {
            logger_1.logger.info('CATI survey unassignment request received', {
                body: req.body,
                userId: req.user?.id
            });
            // Validate request body
            const dto = (0, class_transformer_1.plainToInstance)(cati_survey_dto_1.CatiSurveyUnassignmentDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                logger_1.logger.error('DTO validation failed in unassignDataFromTelecaller', {
                    body: req.body,
                    dto,
                    errors: errors.map(e => ({
                        property: e.property,
                        value: e.value,
                        constraints: e.constraints
                    }))
                });
                response_1.ResponseHelper.validationError(res, 'Validation failed', errors);
                return;
            }
            // Perform unassignment
            const unassignmentResult = await this.service.unassignDataFromTelecaller({
                teleform_user_id: dto.teleform_user_id,
                ac_code: dto.ac_code
            });
            logger_1.logger.info('CATI survey unassignment completed successfully', {
                teleformUserId: dto.teleform_user_id,
                acCode: dto.ac_code,
                unassignedCount: unassignmentResult.unassigned_count,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, unassignmentResult, 'Data unassigned from telecaller successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in unassignDataFromTelecaller:', {
                error: error.message,
                stack: error.stack,
                body: req.body,
                userId: req.user?.id
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            if (error instanceof errors_1.NotFoundError) {
                return response_1.ResponseHelper.notFound(res, error.message);
            }
            response_1.ResponseHelper.internalError(res, error.message || 'Failed to unassign data from telecaller');
        }
    };
}
exports.CatiSurveyAssignmentController = CatiSurveyAssignmentController;
