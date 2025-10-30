"use strict";
/**
 * Team Registration Controller
 *
 * Handles HTTP requests for Team Registration API endpoints
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamRegistrationController = void 0;
const async_handler_1 = require("../../utils/async-handler");
const team_registration_dto_1 = require("../../dto/team-registration.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class TeamRegistrationController {
    teamRegistrationService;
    constructor(teamRegistrationService) {
        this.teamRegistrationService = teamRegistrationService;
    }
    /**
     * Get Team Registration list with filtering and pagination
     * Returns agency-wise team registration summary with all 11 required fields
     */
    getTeamRegistrationList = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            // Validate query parameters
            const queryDto = (0, class_transformer_1.plainToClass)(team_registration_dto_1.TeamRegistrationListQueryDto, req.query);
            const validationErrors = await (0, class_validator_1.validate)(queryDto);
            if (validationErrors.length > 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Validation failed',
                    details: validationErrors.map(err => ({
                        field: err.property,
                        errors: Object.values(err.constraints || {})
                    })),
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.teamRegistrationService.getTeamRegistrationList({
                agency_id: queryDto.agency_id,
                agency_name: queryDto.agency_name,
                username: queryDto.username,
                status: queryDto.status,
                page: queryDto.page || 1,
                limit: queryDto.limit || 20
            });
            res.json({
                success: true,
                data: result,
                message: 'Team Registration list retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getTeamRegistrationList controller:', { error, query: req.query });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get Team Registration filter options for dropdowns
     * Returns agencies, QC agencies, and status options
     */
    getTeamRegistrationFilters = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const result = await this.teamRegistrationService.getTeamRegistrationFilters();
            res.json({
                success: true,
                data: result,
                message: 'Team Registration filters retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getTeamRegistrationFilters controller:', { error });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
}
exports.TeamRegistrationController = TeamRegistrationController;
