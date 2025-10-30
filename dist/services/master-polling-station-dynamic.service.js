"use strict";
/**
 * Master Polling Station Dynamic Service
 *
 * Business logic layer for Master Polling Station Dynamic operations
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterPollingStationDynamicService = void 0;
const logger_1 = require("../utils/logger");
class MasterPollingStationDynamicService {
    masterPollingStationDynamicRepository;
    constructor(masterPollingStationDynamicRepository) {
        this.masterPollingStationDynamicRepository = masterPollingStationDynamicRepository;
    }
    async getMasterPollingStationDynamicList(searchParams) {
        try {
            // Set default pagination values
            const params = {
                page: 1,
                limit: 20,
                ...searchParams
            };
            return await this.masterPollingStationDynamicRepository.getMasterPollingStationDynamicList(params);
        }
        catch (error) {
            logger_1.logger.error('Error in getMasterPollingStationDynamicList service:', { error, searchParams });
            throw error;
        }
    }
    async getMasterPollingStationDynamicFilters() {
        try {
            return await this.masterPollingStationDynamicRepository.getMasterPollingStationDynamicFilters();
        }
        catch (error) {
            logger_1.logger.error('Error in getMasterPollingStationDynamicFilters service:', { error });
            throw error;
        }
    }
    async getMasterPollingStationDynamicSearch(searchParams) {
        try {
            // Set default pagination values
            const params = {
                page: 1,
                limit: 20,
                ...searchParams
            };
            return await this.masterPollingStationDynamicRepository.getMasterPollingStationDynamicSearch(params);
        }
        catch (error) {
            logger_1.logger.error('Error in getMasterPollingStationDynamicSearch service:', { error, searchParams });
            throw error;
        }
    }
    async getMasterPollingStationDynamicForUpdate(id) {
        try {
            return await this.masterPollingStationDynamicRepository.getMasterPollingStationDynamicForUpdate(id);
        }
        catch (error) {
            logger_1.logger.error('Error in getMasterPollingStationDynamicForUpdate service:', { error, id });
            throw error;
        }
    }
    async updateMasterPollingStationDynamic(id, updateData) {
        try {
            return await this.masterPollingStationDynamicRepository.updateMasterPollingStationDynamic(id, updateData);
        }
        catch (error) {
            logger_1.logger.error('Error in updateMasterPollingStationDynamic service:', { error, id, updateData });
            throw error;
        }
    }
}
exports.MasterPollingStationDynamicService = MasterPollingStationDynamicService;
