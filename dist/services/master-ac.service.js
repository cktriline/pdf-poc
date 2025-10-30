"use strict";
/**
 * Master AC Service
 * Business logic for Master AC system
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterACService = void 0;
const master_ac_repository_1 = require("../repositories/master-ac.repository");
const logger_1 = require("../utils/logger");
class MasterACService {
    masterACRepository;
    constructor() {
        this.masterACRepository = new master_ac_repository_1.MasterACRepository();
    }
    /**
     * Get Master AC list with filtering and pagination
     */
    async getMasterACList(search, page = 1, limit = 20) {
        try {
            logger_1.logger.info('Fetching master AC list', { search, page, limit });
            const result = await this.masterACRepository.getMasterACList(search, page, limit);
            logger_1.logger.info('Master AC list retrieved successfully', {
                totalCount: result.total_count,
                currentPage: result.current_page,
                totalPages: result.total_pages
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACList:', { error, search, page, limit });
            throw error;
        }
    }
    /**
     * Get Master AC by ID
     */
    async getMasterACById(ac_code) {
        try {
            logger_1.logger.info('Fetching master AC by ID', { ac_code });
            const result = await this.masterACRepository.getMasterACById(ac_code);
            if (result) {
                logger_1.logger.info('Master AC retrieved successfully', { ac_code, ac_name: result.ac_name });
            }
            else {
                logger_1.logger.warn('Master AC not found', { ac_code });
            }
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACById:', { error, ac_code });
            throw error;
        }
    }
    /**
     * Get Master AC filters
     */
    async getMasterACFilters() {
        try {
            logger_1.logger.info('Fetching master AC filters');
            const result = await this.masterACRepository.getMasterACFilters();
            logger_1.logger.info('Master AC filters retrieved successfully', {
                acCodesCount: result.ac_codes?.length || 0,
                districtCodesCount: result.district_codes?.length || 0,
                pcCodesCount: result.pc_codes?.length || 0,
                agencyIdsCount: result.agency_ids?.length || 0,
                zoneCodesCount: result.zone_codes?.length || 0
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACFilters:', { error });
            throw error;
        }
    }
    /**
     * Get Master AC statistics
     */
    async getMasterACStats(ac_code) {
        try {
            logger_1.logger.info('Fetching master AC stats', { ac_code });
            const result = await this.masterACRepository.getMasterACStats(ac_code);
            logger_1.logger.info('Master AC stats retrieved successfully', {
                ac_code,
                totalInterviews: result.total_interviews,
                validInterviews: result.valid_interviews,
                rejectedInterviews: result.rejected_interviews
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACStats:', { error, ac_code });
            throw error;
        }
    }
    /**
     * Get Master AC demographics
     */
    async getMasterACDemographics(ac_code) {
        try {
            logger_1.logger.info('Fetching master AC demographics', { ac_code });
            const result = await this.masterACRepository.getMasterACDemographics(ac_code);
            logger_1.logger.info('Master AC demographics retrieved successfully', {
                ac_code,
                ac_name: result.ac_name,
                totalElectorate: result.total_electorate
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACDemographics:', { error, ac_code });
            throw error;
        }
    }
    /**
     * Get Master AC by Agency
     */
    async getMasterACByAgency(agency_id) {
        try {
            logger_1.logger.info('Fetching master AC by agency', { agency_id });
            const result = await this.masterACRepository.getMasterACByAgency(agency_id);
            logger_1.logger.info('Master AC by agency retrieved successfully', {
                agency_id,
                acCount: result.length
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACByAgency:', { error, agency_id });
            throw error;
        }
    }
    /**
     * Get Agency List
     */
    async getAgencyList() {
        try {
            logger_1.logger.info('Fetching agency list');
            const result = await this.masterACRepository.getAgencyList();
            logger_1.logger.info('Agency list retrieved successfully', {
                agencyCount: result.length
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getAgencyList:', { error });
            throw error;
        }
    }
    /**
     * Get Master AC with Interview Stats
     */
    async getMasterACWithInterviewStats(search, page = 1, limit = 20) {
        try {
            logger_1.logger.info('Fetching master AC with interview stats', { search, page, limit });
            const result = await this.masterACRepository.getMasterACWithInterviewStats(search, page, limit);
            logger_1.logger.info('Master AC with interview stats retrieved successfully', {
                totalCount: result.total_count,
                currentPage: result.current_page,
                totalPages: result.total_pages
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACWithInterviewStats:', { error, search, page, limit });
            throw error;
        }
    }
    /**
     * Get Master AC by AC Name
     */
    async getMasterACByName(ac_name) {
        try {
            logger_1.logger.info('Fetching master AC by name', { ac_name });
            const result = await this.masterACRepository.getMasterACByName(ac_name);
            if (result) {
                logger_1.logger.info('Master AC retrieved successfully', { ac_name, ac_code: result.ac_code });
            }
            else {
                logger_1.logger.warn('Master AC not found', { ac_name });
            }
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACByName:', { error, ac_name });
            throw error;
        }
    }
    async getMasterACSearch(searchParams) {
        try {
            logger_1.logger.info('Fetching master AC search results', { search: searchParams });
            const result = await this.masterACRepository.getMasterACSearch(searchParams);
            logger_1.logger.info('Master AC search results retrieved successfully', {
                totalCount: result.total_count,
                currentPage: result.current_page,
                totalPages: result.total_pages
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - getMasterACSearch:', { error, searchParams });
            throw error;
        }
    }
    /**
     * Update Master AC demographic data
     */
    async updateMasterAC(ac_code, updateData) {
        try {
            logger_1.logger.info('Updating Master AC:', { ac_code, updateData });
            const result = await this.masterACRepository.updateMasterAC(ac_code, updateData);
            if (result) {
                logger_1.logger.info('Master AC updated successfully:', { ac_code });
            }
            else {
                logger_1.logger.warn('Master AC update failed - no rows affected:', { ac_code });
            }
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in master AC service - updateMasterAC:', { error, ac_code, updateData });
            throw error;
        }
    }
}
exports.MasterACService = MasterACService;
