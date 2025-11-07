"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DropdownService = void 0;
const dropdown_repository_1 = require("@/repositories/dropdown.repository");
const logger_1 = require("@/utils/logger");
/**
 * Dropdown Service
 * Business logic for dropdown operations
 * Based on interview_log_related_api.md specifications
 */
class DropdownService {
    repository;
    constructor() {
        this.repository = new dropdown_repository_1.DropdownRepository();
    }
    /**
     * Get all agencies for agency filter dropdown
     */
    async getAgencies() {
        try {
            logger_1.logger.info('DropdownService: Getting agencies');
            const result = await this.repository.getAgencies();
            logger_1.logger.info('DropdownService: Successfully retrieved agencies', { count: Object.keys(result.data).length });
            return result;
        }
        catch (error) {
            logger_1.logger.error('DropdownService: Error getting agencies', { error });
            throw error;
        }
    }
    /**
     * Get all Assembly Constituencies (filtered by agency_id if provided)
     */
    async getACList(agencyId) {
        try {
            logger_1.logger.info('DropdownService: Getting AC list', { agencyId });
            const result = await this.repository.getACList(agencyId);
            logger_1.logger.info('DropdownService: Successfully retrieved AC list', {
                agencyId,
                count: Object.keys(result.data).length
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('DropdownService: Error getting AC list', { error, agencyId });
            throw error;
        }
    }
    /**
     * Get polling stations (filtered by ac_code if provided)
     */
    async getPollingStations(acCode) {
        try {
            logger_1.logger.info('DropdownService: Getting polling stations', { acCode });
            const result = await this.repository.getPollingStations(acCode);
            logger_1.logger.info('DropdownService: Successfully retrieved polling stations', {
                acCode,
                count: Object.keys(result.data).length
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('DropdownService: Error getting polling stations', { error, acCode });
            throw error;
        }
    }
    /**
     * Get all users
     */
    async getUsers() {
        try {
            logger_1.logger.info('DropdownService: Getting all users');
            const result = await this.repository.getUsers();
            logger_1.logger.info('DropdownService: Successfully retrieved all users', {
                count: Object.keys(result.data).length
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('DropdownService: Error getting users', { error });
            throw error;
        }
    }
    /**
     * Get all interviewers
     */
    async getInterviewers() {
        try {
            logger_1.logger.info('DropdownService: Getting all interviewers');
            const result = await this.repository.getInterviewers();
            logger_1.logger.info('DropdownService: Successfully retrieved all interviewers', {
                count: Object.keys(result.data).length
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('DropdownService: Error getting interviewers', { error });
            throw error;
        }
    }
    /**
     * Get all QC agencies for QC agency filter dropdown
     */
    async getQCAgencies() {
        try {
            logger_1.logger.info('DropdownService: Getting QC agencies');
            const result = await this.repository.getQCAgencies();
            logger_1.logger.info('DropdownService: Successfully retrieved QC agencies', { count: Object.keys(result.data).length });
            return result;
        }
        catch (error) {
            logger_1.logger.error('DropdownService: Error getting QC agencies', { error });
            throw error;
        }
    }
}
exports.DropdownService = DropdownService;
