"use strict";
/**
 * Data Quality Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for data quality functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataQualityService = void 0;
const dataquality_repository_1 = require("../../repositories/dataquality/dataquality.repository");
const base_service_1 = require("../base.service");
class DataQualityService extends base_service_1.BaseService {
    dataQualityRepository;
    constructor() {
        super();
        this.dataQualityRepository = new dataquality_repository_1.DataQualityRepository();
    }
    async getDataQuality(agencyFilter) {
        try {
            this.logInfo('DataQualityService: Getting data quality information', { agencyFilter: agencyFilter?.condition });
            const dataQuality = await this.dataQualityRepository.getDataQuality(agencyFilter);
            this.logInfo('DataQualityService: Data quality information retrieved successfully', {
                totalSample: dataQuality.summary.total_sample,
                sampleAchieved: dataQuality.summary.sample_achieved_numbers,
                totalACs: dataQuality.ac_wise_progress.length,
                completedACs: dataQuality.summary.acs_completed,
                inProgressACs: dataQuality.summary.acs_in_progress,
                yetToInitiateACs: dataQuality.summary.acs_yet_to_initiate,
                agencyFilter: agencyFilter?.condition
            });
            return dataQuality;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting data quality information:');
        }
    }
}
exports.DataQualityService = DataQualityService;
