"use strict";
/**
 * Interview Detail Controller
 * Handles interview detail related API endpoints
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewDetailController = void 0;
const service_container_1 = require("../../container/service-container");
const response_1 = require("../../utils/response");
const async_handler_1 = require("../../utils/async-handler");
const interview_detail_dto_1 = require("../../dto/interview-detail.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class InterviewDetailController {
    interviewDetailService;
    constructor(interviewDetailService) {
        this.interviewDetailService = interviewDetailService || (0, service_container_1.getInterviewDetailService)();
    }
    /**
     * Get interview detail list with filtering and pagination
     */
    getInterviewList = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const queryDto = (0, class_transformer_1.plainToClass)(interview_detail_dto_1.InterviewDetailListQueryDto, req.query);
            const errors = await (0, class_validator_1.validate)(queryDto);
            if (errors.length > 0) {
                return response_1.ResponseHelper.validationError(res, 'Validation failed');
            }
            const { page = 1, limit = 50, ...filters } = queryDto;
            const agency_id = 1; // Hardcoded for now
            const result = await this.interviewDetailService.getInterviewList({
                ...filters,
                agency_id,
                page: Number(page),
                limit: Number(limit),
                ac_code: filters.ac_code ? Number(filters.ac_code) : undefined
            });
            return response_1.ResponseHelper.success(res, result, 'Interview detail list retrieved successfully');
        }
        catch (error) {
            console.error('Error in getInterviewList controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get specific interview details by server_id
     */
    getInterviewById = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { server_id } = req.params;
            if (!server_id || isNaN(Number(server_id))) {
                return response_1.ResponseHelper.error(res, 'Invalid server ID', 400);
            }
            const agency_id = 1; // Hardcoded for now
            const interview = await this.interviewDetailService.getInterviewById(Number(server_id), agency_id);
            if (!interview) {
                return response_1.ResponseHelper.error(res, 'Interview not found', 404);
            }
            return response_1.ResponseHelper.success(res, interview, 'Interview details retrieved successfully');
        }
        catch (error) {
            console.error('Error in getInterviewById controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get interview filter options
     */
    getInterviewFilters = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const agency_id = 1; // Hardcoded for now
            const filters = await this.interviewDetailService.getInterviewFilters(agency_id);
            return response_1.ResponseHelper.success(res, filters, 'Interview filters retrieved successfully');
        }
        catch (error) {
            console.error('Error in getInterviewFilters controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get interview audio files
     */
    getInterviewAudioFiles = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { server_id } = req.params;
            if (!server_id || isNaN(Number(server_id))) {
                return response_1.ResponseHelper.error(res, 'Invalid server ID', 400);
            }
            const audioFiles = await this.interviewDetailService.getInterviewAudioFiles(Number(server_id));
            return response_1.ResponseHelper.success(res, audioFiles, 'Interview audio files retrieved successfully');
        }
        catch (error) {
            console.error('Error in getInterviewAudioFiles controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get interview GPS data
     */
    getInterviewGPSData = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { server_id } = req.params;
            if (!server_id || isNaN(Number(server_id))) {
                return response_1.ResponseHelper.error(res, 'Invalid server ID', 400);
            }
            const gpsData = await this.interviewDetailService.getInterviewGPSData(Number(server_id));
            return response_1.ResponseHelper.success(res, gpsData, 'Interview GPS data retrieved successfully');
        }
        catch (error) {
            console.error('Error in getInterviewGPSData controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
}
exports.InterviewDetailController = InterviewDetailController;
