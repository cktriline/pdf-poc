"use strict";
/**
 * Team Registration New Service
 * Business logic for creating new team registrations
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamRegistrationNewService = void 0;
const logger_1 = require("../utils/logger");
class TeamRegistrationNewService {
    teamRegistrationNewRepository;
    constructor(teamRegistrationNewRepository) {
        this.teamRegistrationNewRepository = teamRegistrationNewRepository;
    }
    /**
     * Create new team registration
     */
    async createNewRegistration(registration) {
        try {
            return await this.teamRegistrationNewRepository.createNewRegistration(registration);
        }
        catch (error) {
            logger_1.logger.error('Error in createNewRegistration service:', { error, registration });
            throw error;
        }
    }
    /**
     * Get QC agencies for dropdown
     */
    async getQCAgencies() {
        try {
            return await this.teamRegistrationNewRepository.getQCAgencies();
        }
        catch (error) {
            logger_1.logger.error('Error in getQCAgencies service:', { error });
            throw error;
        }
    }
    /**
     * Get team registration by agency ID
     */
    async getTeamRegistrationById(agencyId) {
        try {
            return await this.teamRegistrationNewRepository.getTeamRegistrationById(agencyId);
        }
        catch (error) {
            logger_1.logger.error('Error in getTeamRegistrationById service:', { error, agencyId });
            throw error;
        }
    }
    /**
     * Update team registration
     */
    async updateTeamRegistration(agencyId, registration) {
        try {
            return await this.teamRegistrationNewRepository.updateTeamRegistration(agencyId, registration);
        }
        catch (error) {
            logger_1.logger.error('Error in updateTeamRegistration service:', { error, agencyId, registration });
            throw error;
        }
    }
    /**
     * Toggle Re-QC status for agency
     */
    async toggleReQCStatus(agencyId, dataSendForReQC) {
        try {
            // Validate Re-QC status value
            if (![0, 1].includes(dataSendForReQC)) {
                throw new Error('Invalid Re-QC status value. Must be 1 (Enable) or 0 (Disable)');
            }
            return await this.teamRegistrationNewRepository.toggleReQCStatus(agencyId, dataSendForReQC);
        }
        catch (error) {
            logger_1.logger.error('Error in toggleReQCStatus service:', { error, agencyId, dataSendForReQC });
            throw error;
        }
    }
}
exports.TeamRegistrationNewService = TeamRegistrationNewService;
