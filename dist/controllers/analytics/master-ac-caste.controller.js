"use strict";
/**
 * Master AC Caste Controller
 * Handles Master AC Caste related API endpoints
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterACCasteController = void 0;
const service_container_1 = require("../../container/service-container");
const response_1 = require("../../utils/response");
const async_handler_1 = require("../../utils/async-handler");
const master_ac_caste_dto_1 = require("../../dto/master-ac-caste.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class MasterACCasteController {
    masterACCasteService;
    constructor(masterACCasteService) {
        this.masterACCasteService = masterACCasteService || (0, service_container_1.getMasterACCasteService)();
    }
    /**
     * Get Master AC Caste list with filtering and pagination
     */
    getMasterACCasteList = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const queryDto = (0, class_transformer_1.plainToClass)(master_ac_caste_dto_1.MasterACCasteListQueryDto, req.query);
            const errors = await (0, class_validator_1.validate)(queryDto);
            if (errors.length > 0) {
                return response_1.ResponseHelper.validationError(res, 'Validation failed');
            }
            const { page = 1, limit = 20, ...filters } = queryDto;
            const result = await this.masterACCasteService.getMasterACCasteList({
                ...filters,
                page: Number(page),
                limit: Number(limit)
            });
            return response_1.ResponseHelper.success(res, result, 'Master AC Caste list retrieved successfully');
        }
        catch (error) {
            console.error('Error in getMasterACCasteList controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get specific Master AC Caste details by ID
     */
    getMasterACCasteById = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                return response_1.ResponseHelper.error(res, 'Invalid ID', 400);
            }
            const caste = await this.masterACCasteService.getMasterACCasteById(Number(id));
            if (!caste) {
                return response_1.ResponseHelper.error(res, 'Master AC Caste not found', 404);
            }
            return response_1.ResponseHelper.success(res, caste, 'Master AC Caste details retrieved successfully');
        }
        catch (error) {
            console.error('Error in getMasterACCasteById controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get Master AC Caste filter options
     */
    getMasterACCasteFilters = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const filters = await this.masterACCasteService.getMasterACCasteFilters();
            return response_1.ResponseHelper.success(res, filters, 'Master AC Caste filters retrieved successfully');
        }
        catch (error) {
            console.error('Error in getMasterACCasteFilters controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get Master AC Caste by AC Code
     */
    getMasterACCasteByACCode = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { ac_code } = req.params;
            if (!ac_code || isNaN(Number(ac_code))) {
                return response_1.ResponseHelper.error(res, 'Invalid AC code', 400);
            }
            const castes = await this.masterACCasteService.getMasterACCasteByACCode(Number(ac_code));
            return response_1.ResponseHelper.success(res, castes, 'Master AC Caste by AC code retrieved successfully');
        }
        catch (error) {
            console.error('Error in getMasterACCasteByACCode controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get Master AC Caste by Caste Name
     */
    getMasterACCasteByCasteName = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const caste_name = req.params.caste_name;
            if (!caste_name || caste_name.trim() === '') {
                return res.status(400).json({
                    success: false,
                    error: 'Caste name is required',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterACCasteService.getMasterACCasteByCasteName(caste_name);
            if (!result || result.length === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'Master AC Caste not found',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            res.json({
                success: true,
                data: result,
                message: 'Master AC Caste retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterACCasteByCasteName controller:', { error, caste_name: req.params.caste_name });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get Master AC Caste by Caste Code
     */
    getMasterACCasteByCasteCode = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const caste_code = req.params.caste_code;
            if (!caste_code || caste_code.trim() === '') {
                return res.status(400).json({
                    success: false,
                    error: 'Caste code is required',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterACCasteService.getMasterACCasteByCasteCode(caste_code);
            if (!result || result.length === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'Master AC Caste not found',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            res.json({
                success: true,
                data: result,
                message: 'Master AC Caste retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterACCasteByCasteCode controller:', { error, caste_code: req.params.caste_code });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    getMasterACCasteSearch = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { ac_code, caste_name, caste_code, page = 1, limit = 20 } = req.query;
            if (ac_code && isNaN(Number(ac_code))) {
                return res.status(400).json({
                    success: false,
                    error: 'AC code must be a number',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterACCasteService.getMasterACCasteSearch({
                ac_code: ac_code ? Number(ac_code) : undefined,
                caste_name: caste_name,
                caste_code: caste_code,
                page: Number(page),
                limit: Number(limit)
            });
            res.json({
                success: true,
                data: result,
                message: 'Master AC Caste search results retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterACCasteSearch controller:', { error, query: req.query });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Update Master AC Caste data
     * PUT /api/dashboard/master-ac-caste/update/:id
     */
    updateMasterACCaste = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid ID',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            // Validate request body
            const updateDto = (0, class_transformer_1.plainToClass)(master_ac_caste_dto_1.MasterACCasteUpdateDto, req.body);
            const errors = await (0, class_validator_1.validate)(updateDto);
            if (errors.length > 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Validation failed',
                    details: errors.map(error => ({
                        property: error.property,
                        constraints: error.constraints
                    })),
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            // Check if at least one field is provided for update
            const updateData = req.body;
            const hasValidFields = Object.keys(updateData).some(key => updateData[key] !== undefined && updateData[key] !== null && updateData[key] !== '');
            if (!hasValidFields) {
                return res.status(400).json({
                    success: false,
                    error: 'At least one field must be provided for update',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterACCasteService.updateMasterACCaste(id, updateData);
            if (result) {
                res.json({
                    success: true,
                    data: { id, updated: true },
                    message: 'Master AC Caste updated successfully',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            else {
                res.status(404).json({
                    success: false,
                    error: 'Master AC Caste not found or no changes made',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
        }
        catch (error) {
            console.error('Error in updateMasterACCaste controller:', { error, id: req.params.id, body: req.body });
            if (error.message && error.message.includes('not found')) {
                return res.status(404).json({
                    success: false,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get Master AC Caste data for update form
     */
    getMasterACCasteForUpdate = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid ID',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const masterACCaste = await this.masterACCasteService.getMasterACCasteById(id);
            if (!masterACCaste) {
                return res.status(404).json({
                    success: false,
                    error: 'Master AC Caste not found',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            // Return only the fields that can be updated
            const updateFormData = {
                id: masterACCaste.id,
                caste_name: masterACCaste.caste_name,
                absoulte_caste: masterACCaste.absoulte_caste,
                caste: masterACCaste.caste,
                caste_code: masterACCaste.caste_code,
                castecode: masterACCaste.castecode,
                minsample: masterACCaste.minsample
            };
            res.json({
                success: true,
                data: updateFormData,
                message: 'Master AC Caste data retrieved for update form',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterACCasteForUpdate controller:', { error, id: req.params.id });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
}
exports.MasterACCasteController = MasterACCasteController;
