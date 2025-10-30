"use strict";
/**
 * Project Setting Service
 * Business logic for Project Setting operations
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectSettingService = void 0;
const logger_1 = require("../utils/logger");
class ProjectSettingService {
    projectSettingRepository;
    constructor(projectSettingRepository) {
        this.projectSettingRepository = projectSettingRepository;
    }
    /**
     * Get current project settings
     */
    async getProjectSetting() {
        try {
            return await this.projectSettingRepository.getProjectSetting();
        }
        catch (error) {
            logger_1.logger.error('Error in getProjectSetting service:', { error });
            throw error;
        }
    }
    /**
     * Update project settings
     */
    async updateProjectSetting(settings) {
        try {
            return await this.projectSettingRepository.updateProjectSetting(settings);
        }
        catch (error) {
            logger_1.logger.error('Error in updateProjectSetting service:', { error, settings });
            throw error;
        }
    }
    /**
     * Update project setting instance fields
     */
    async updateProjectSettingInstance(settings) {
        try {
            return await this.projectSettingRepository.updateProjectSettingInstance(settings);
        }
        catch (error) {
            logger_1.logger.error('Error in updateProjectSettingInstance service:', { error, settings });
            throw error;
        }
    }
    async updateProjectSettingSample(settings) {
        try {
            return await this.projectSettingRepository.updateProjectSettingSample(settings);
        }
        catch (error) {
            logger_1.logger.error('Error in updateProjectSettingSample service:', { error, settings });
            throw error;
        }
    }
    async updateProjectSettingDates(settings) {
        try {
            return await this.projectSettingRepository.updateProjectSettingDates(settings);
        }
        catch (error) {
            logger_1.logger.error('Error in updateProjectSettingDates service:', { error, settings });
            throw error;
        }
    }
}
exports.ProjectSettingService = ProjectSettingService;
