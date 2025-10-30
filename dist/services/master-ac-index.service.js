"use strict";
/**
 * Master AC Index Service - Simplified Version
 * Business logic for Master AC Index management with interview statistics
 * Returns only 6 fields: ac_code, ac_name, agency_id, agency_name, total_interview, valid_interview
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterACIndexService = void 0;
const logger_1 = require("../utils/logger");
class MasterACIndexService {
    masterACIndexRepository;
    constructor(masterACIndexRepository) {
        this.masterACIndexRepository = masterACIndexRepository;
    }
    async getMasterACIndexList(searchParams) {
        try {
            const result = await this.masterACIndexRepository.getMasterACIndexList(searchParams);
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error in getMasterACIndexList service:', { error, searchParams });
            throw error;
        }
    }
    async getMasterACIndexFilters() {
        try {
            return await this.masterACIndexRepository.getMasterACIndexFilters();
        }
        catch (error) {
            logger_1.logger.error('Error in getMasterACIndexFilters service:', { error });
            throw error;
        }
    }
    async getMasterACIndexSearch(searchParams) {
        try {
            return await this.masterACIndexRepository.getMasterACIndexSearch(searchParams);
        }
        catch (error) {
            logger_1.logger.error('Error in getMasterACIndexSearch service:', { error, searchParams });
            throw error;
        }
    }
    async getMasterACForUpdate(ac_code) {
        try {
            return await this.masterACIndexRepository.getMasterACForUpdate(ac_code);
        }
        catch (error) {
            logger_1.logger.error('Error in getMasterACForUpdate service:', { error, ac_code });
            throw error;
        }
    }
    async updateMasterAC(ac_code, agency_id) {
        try {
            return await this.masterACIndexRepository.updateMasterAC(ac_code, agency_id);
        }
        catch (error) {
            logger_1.logger.error('Error in updateMasterAC service:', { error, ac_code, agency_id });
            throw error;
        }
    }
    /**
     * Update agency assignment for a specific AC
     */
    async updateMasterACIndexAgency(ac_code, agency_id) {
        try {
            return await this.masterACIndexRepository.updateMasterACIndexAgency(ac_code, agency_id);
        }
        catch (error) {
            logger_1.logger.error('Error in updateMasterACIndexAgency service:', { error, ac_code, agency_id });
            throw error;
        }
    }
}
exports.MasterACIndexService = MasterACIndexService;
