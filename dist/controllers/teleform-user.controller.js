"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeleformUserController = void 0;
const teleform_user_service_1 = require("@/services/teleform-user.service");
const response_1 = require("@/utils/response");
const messages_1 = require("@/constants/messages");
const logger_1 = require("@/utils/logger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const teleform_user_dto_1 = require("@/dto/teleform-user.dto");
/**
 * Teleform User Controller
 * Handles HTTP requests for teleform user management
 */
class TeleformUserController {
    service;
    constructor(service) {
        this.service = service || new teleform_user_service_1.TeleformUserService();
    }
    /**
     * Create a new teleform user
     * POST /api/teleform-users
     */
    createTeleformUser = async (req, res, next) => {
        try {
            logger_1.logger.info('Create teleform user request received', {
                body: req.body,
                userId: req.user?.id
            });
            // Validate request body
            const dto = (0, class_transformer_1.plainToInstance)(teleform_user_dto_1.CreateTeleformUserDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                response_1.ResponseHelper.validationError(res, 'Validation failed', errors);
                return;
            }
            // Create the teleform user
            const newUser = await this.service.createTeleformUser(dto, req.user?.id);
            logger_1.logger.info('Teleform user created successfully', {
                id: newUser.id,
                teleformUserId: newUser.teleform_user_id,
                userId: req.user?.id
            });
            response_1.ResponseHelper.created(res, newUser, messages_1.MessageHelper.getSuccess('TELEFORM_USER', 'CREATE_SUCCESS'));
        }
        catch (error) {
            logger_1.logger.error('Teleform user creation error', {
                error: error.message || error,
                statusCode: error.statusCode,
                userId: req.user?.id,
                body: req.body
            });
            // Handle AppError with proper status code and message
            if (error.statusCode && error.statusCode === 409) {
                return response_1.ResponseHelper.conflict(res, error.message);
            }
            if (error.statusCode) {
                return response_1.ResponseHelper.error(res, error.message, error.statusCode);
            }
            next(error);
        }
    };
    /**
     * Get teleform user by ID
     * GET /api/teleform-users/:id
     */
    getTeleformUserById = async (req, res, next) => {
        try {
            const { id } = req.params;
            logger_1.logger.info('Get teleform user by ID request received', {
                id,
                userId: req.user?.id
            });
            const user = await this.service.getTeleformUserById(Number(id));
            logger_1.logger.info('Teleform user retrieved successfully', {
                id: user.id,
                teleformUserId: user.teleform_user_id,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, user, messages_1.MessageHelper.getSuccess('TELEFORM_USER', 'RETRIEVED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * Get teleform user by teleform_user_id
     * GET /api/teleform-users/teleform-id/:teleformUserId
     */
    getTeleformUserByTeleformId = async (req, res, next) => {
        try {
            const { teleformUserId } = req.params;
            logger_1.logger.info('Get teleform user by teleform_user_id request received', {
                teleformUserId,
                userId: req.user?.id
            });
            const user = await this.service.getTeleformUserByTeleformId(Number(teleformUserId));
            logger_1.logger.info('Teleform user retrieved by teleform_user_id', {
                id: user.id,
                teleformUserId: user.teleform_user_id,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, user, messages_1.MessageHelper.getSuccess('TELEFORM_USER', 'RETRIEVED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * Get teleform user by mobile number
     * GET /api/teleform-users/mobile/:mobileNumber
     */
    getTeleformUserByMobileNumber = async (req, res, next) => {
        try {
            const { mobileNumber } = req.params;
            logger_1.logger.info('Get teleform user by mobile number request received', {
                mobileNumber,
                userId: req.user?.id
            });
            const user = await this.service.getTeleformUserByMobileNumber(mobileNumber);
            logger_1.logger.info('Teleform user retrieved by mobile number', {
                id: user.id,
                teleformUserId: user.teleform_user_id,
                mobileNumber: user.mobile_number,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, user, messages_1.MessageHelper.getSuccess('TELEFORM_USER', 'RETRIEVED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * Get all teleform users with filters
     * GET /api/teleform-users
     */
    getAllTeleformUsers = async (req, res, next) => {
        try {
            logger_1.logger.info('Get all teleform users request received', {
                query: req.query,
                userId: req.user?.id
            });
            // Validate query parameters
            const dto = (0, class_transformer_1.plainToInstance)(teleform_user_dto_1.TeleformUserQueryDto, req.query);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                response_1.ResponseHelper.validationError(res, 'Query validation failed', errors);
                return;
            }
            const filters = {
                teleform_user_id: dto.teleform_user_id,
                mobile_number: dto.mobile_number,
                name: dto.name,
                form_id: dto.form_id,
                fill_form: dto.fill_form,
                qc: dto.qc,
                supervisor_id: dto.supervisor_id,
                agency_id: dto.agency_id,
                telecalling_group_id: dto.telecalling_group_id,
                under_training: dto.under_training,
                status: dto.status,
                page: dto.page,
                limit: dto.limit,
                search: dto.search
            };
            const users = await this.service.getAllTeleformUsers(filters);
            const total = await this.service.countTeleformUsers(filters);
            const totalPages = Math.ceil(total / (filters.limit || 10));
            logger_1.logger.info('Teleform users retrieved successfully', {
                count: users.length,
                total,
                page: filters.page || 1,
                limit: filters.limit || 10,
                userId: req.user?.id
            });
            response_1.ResponseHelper.successWithPagination(res, users, {
                page: filters.page || 1,
                limit: filters.limit || 10,
                total
            }, messages_1.MessageHelper.getSuccess('TELEFORM_USER', 'LIST_RETRIEVED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * Update teleform user
     * PUT /api/teleform-users/:id
     */
    updateTeleformUser = async (req, res, next) => {
        try {
            const { id } = req.params;
            logger_1.logger.info('Update teleform user request received', {
                id,
                body: req.body,
                userId: req.user?.id
            });
            // Validate request body
            const dto = (0, class_transformer_1.plainToInstance)(teleform_user_dto_1.UpdateTeleformUserDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                response_1.ResponseHelper.validationError(res, 'Validation failed', errors);
                return;
            }
            // Update the teleform user
            const updatedUser = await this.service.updateTeleformUser(Number(id), dto, req.user?.id);
            logger_1.logger.info('Teleform user updated successfully', {
                id: updatedUser.id,
                teleformUserId: updatedUser.teleform_user_id,
                updatedFields: Object.keys(dto),
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, updatedUser, messages_1.MessageHelper.getSuccess('TELEFORM_USER', 'UPDATED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * Delete teleform user
     * DELETE /api/teleform-users/:id
     */
    deleteTeleformUser = async (req, res, next) => {
        try {
            const { id } = req.params;
            logger_1.logger.info('Delete teleform user request received', {
                id,
                userId: req.user?.id
            });
            await this.service.deleteTeleformUser(Number(id), req.user?.id);
            logger_1.logger.info('Teleform user deleted successfully', {
                id,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, null, messages_1.MessageHelper.getSuccess('TELEFORM_USER', 'DELETED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * Verify teleform user
     * POST /api/teleform-users/verify
     */
    verifyTeleformUser = async (req, res, next) => {
        try {
            logger_1.logger.info('Verify teleform user request received', {
                body: req.body,
                userId: req.user?.id
            });
            // Validate request body
            const dto = (0, class_transformer_1.plainToInstance)(teleform_user_dto_1.TeleformUserVerificationDto, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                response_1.ResponseHelper.validationError(res, 'Validation failed', errors);
                return;
            }
            // Verify the teleform user
            const user = await this.service.verifyTeleformUser(dto);
            logger_1.logger.info('Teleform user verified successfully', {
                id: user.id,
                teleformUserId: user.teleform_user_id,
                name: user.name,
                mobileNumber: user.mobile_number,
                userId: req.user?.id
            });
            response_1.ResponseHelper.success(res, user, messages_1.MessageHelper.getSuccess('TELEFORM_USER', 'VERIFIED'));
        }
        catch (error) {
            next(error);
        }
    };
}
exports.TeleformUserController = TeleformUserController;
