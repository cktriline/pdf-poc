"use strict";
/**
 * Team Registration New Controller
 * HTTP request handling for new team registrations
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamRegistrationNewController = void 0;
const async_handler_1 = require("../../utils/async-handler");
const team_registration_new_dto_1 = require("../../dto/team-registration-new.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class TeamRegistrationNewController {
    teamRegistrationNewService;
    constructor(teamRegistrationNewService) {
        this.teamRegistrationNewService = teamRegistrationNewService;
    }
    /**
     * Create new team registration
     */
    createNewRegistration = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const registrationDto = (0, class_transformer_1.plainToClass)(team_registration_new_dto_1.TeamRegistrationNewDto, req.body);
            const validationErrors = await (0, class_validator_1.validate)(registrationDto);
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
            const { agency_name, qc_agency_id, show_second_level_column, status, qa_id, unique_id, first_name, last_name, email, password } = registrationDto;
            const result = await this.teamRegistrationNewService.createNewRegistration({
                agency_name,
                qc_agency_id,
                show_second_level_column,
                status,
                qa_id,
                unique_id,
                first_name,
                last_name,
                email,
                password
            });
            res.status(201).json({
                success: true,
                data: {
                    agencyId: result.agencyId,
                    userId: result.userId,
                    agency_name,
                    unique_id,
                    message: 'Team registration created successfully'
                },
                message: 'Team registration created successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in createNewRegistration controller:', { error, body: req.body });
            res.status(500).json({
                success: false,
                error: error instanceof Error ? error.message : 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get QC agencies for dropdown
     */
    getQCAgencies = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const qcAgencies = await this.teamRegistrationNewService.getQCAgencies();
            res.json({
                success: true,
                data: qcAgencies,
                message: 'QC agencies retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getQCAgencies controller:', { error });
            res.status(500).json({
                success: false,
                error: error instanceof Error ? error.message : 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get team registration by agency ID
     */
    getTeamRegistrationById = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { agencyId } = req.params;
            const agencyIdNum = parseInt(agencyId, 10);
            if (isNaN(agencyIdNum)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid agency ID',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const registration = await this.teamRegistrationNewService.getTeamRegistrationById(agencyIdNum);
            if (!registration) {
                return res.status(404).json({
                    success: false,
                    error: 'Team registration not found',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            res.json({
                success: true,
                data: registration,
                message: 'Team registration retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getTeamRegistrationById controller:', { error, params: req.params });
            res.status(500).json({
                success: false,
                error: error instanceof Error ? error.message : 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Update team registration
     */
    updateTeamRegistration = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { agencyId } = req.params;
            const agencyIdNum = parseInt(agencyId, 10);
            if (isNaN(agencyIdNum)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid agency ID',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const updateDto = (0, class_transformer_1.plainToClass)(team_registration_new_dto_1.TeamRegistrationUpdateDto, req.body);
            const validationErrors = await (0, class_validator_1.validate)(updateDto);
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
            const result = await this.teamRegistrationNewService.updateTeamRegistration(agencyIdNum, updateDto);
            res.json({
                success: true,
                data: result,
                message: 'Team registration updated successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in updateTeamRegistration controller:', { error, body: req.body, params: req.params });
            res.status(500).json({
                success: false,
                error: error instanceof Error ? error.message : 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Toggle Re-QC status for agency
     */
    toggleReQCStatus = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const toggleDto = (0, class_transformer_1.plainToClass)(team_registration_new_dto_1.ReQCToggleDto, req.body);
            const validationErrors = await (0, class_validator_1.validate)(toggleDto);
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
            const { agency_id, data_send_for_reqc } = toggleDto;
            const result = await this.teamRegistrationNewService.toggleReQCStatus(agency_id, data_send_for_reqc);
            res.json({
                success: true,
                data: result,
                message: 'Re-QC status updated successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in toggleReQCStatus controller:', { error, body: req.body });
            res.status(500).json({
                success: false,
                error: error instanceof Error ? error.message : 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get dropdown options for team registration form
     */
    getDropdownOptions = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const dropdownOptions = {
                show_second_level_column: [
                    { value: 1, label: 'Yes' },
                    { value: 0, label: 'No' }
                ],
                status: [
                    { value: 1, label: 'Active' },
                    { value: 2, label: 'Inactive' }
                ]
            };
            res.json({
                success: true,
                data: dropdownOptions,
                message: 'Dropdown options retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getDropdownOptions controller:', { error });
            res.status(500).json({
                success: false,
                error: error instanceof Error ? error.message : 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
}
exports.TeamRegistrationNewController = TeamRegistrationNewController;
