"use strict";
/**
 * Team Registration Service
 *
 * Business logic layer for Team Registration operations
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamRegistrationService = void 0;
const logger_1 = require("../utils/logger");
class TeamRegistrationService {
    teamRegistrationRepository;
    constructor(teamRegistrationRepository) {
        this.teamRegistrationRepository = teamRegistrationRepository;
    }
    async getTeamRegistrationList(searchParams) {
        try {
            // Set default pagination values
            const params = {
                page: 1,
                limit: 20,
                ...searchParams
            };
            // Get both the list data and totals in parallel
            const [listResult, totals] = await Promise.all([
                this.teamRegistrationRepository.getTeamRegistrationList(params),
                this.teamRegistrationRepository.getTeamRegistrationTotals()
            ]);
            // Add totals to the result
            return {
                ...listResult,
                totals
            };
        }
        catch (error) {
            logger_1.logger.error('Error in getTeamRegistrationList service:', { error, searchParams });
            throw error;
        }
    }
    async getTeamRegistrationFilters() {
        try {
            return await this.teamRegistrationRepository.getTeamRegistrationFilters();
        }
        catch (error) {
            logger_1.logger.error('Error in getTeamRegistrationFilters service:', { error });
            throw error;
        }
    }
    async getTeamRegistrationTotals() {
        try {
            return await this.teamRegistrationRepository.getTeamRegistrationTotals();
        }
        catch (error) {
            logger_1.logger.error('Error in getTeamRegistrationTotals service:', { error });
            throw error;
        }
    }
}
exports.TeamRegistrationService = TeamRegistrationService;
