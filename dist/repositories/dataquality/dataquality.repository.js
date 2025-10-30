"use strict";
/**
 * Data Quality Repository
 * PRIMARY USED IN PMT DASHBOARD - Data access layer for data quality functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataQualityRepository = void 0;
const analytics_1 = require("../../database/analytics");
const base_repository_1 = require("../base.repository");
class DataQualityRepository extends base_repository_1.BaseRepository {
    async getDataQuality(agencyFilter) {
        try {
            // Get total sample size from survey_setting table
            const totalSampleQuery = `
        SELECT total_sample 
        FROM survey_setting 
        WHERE id = 1
        LIMIT 1
      `;
            const totalSampleResult = await (0, analytics_1.executeAnalyticsQueryOne)(totalSampleQuery);
            const totalSample = totalSampleResult?.total_sample || 5000;
            // Get sample achieved (numbers) - interviews with valid statuses
            const sampleAchievedQuery = `
        SELECT COUNT(*) as sample_achieved
        FROM interview 
        WHERE status IN (10,30,40,50,60,70,80)
          AND status != 0
          ${agencyFilter?.condition || ''}
      `;
            const sampleAchievedResult = await (0, analytics_1.executeAnalyticsQueryOne)(sampleAchievedQuery, agencyFilter?.params || []);
            const sampleAchieved = sampleAchievedResult?.sample_achieved || 0;
            // Calculate sample achieved percentage
            const sampleAchievedPercentage = totalSample > 0 ? Math.round((sampleAchieved * 100) / totalSample * 100) / 100 : 0;
            // Get AC sample size from survey_setting
            const acSampleQuery = `
        SELECT ac_sample 
        FROM survey_setting 
        WHERE id = 1
        LIMIT 1
      `;
            const acSampleResult = await (0, analytics_1.executeAnalyticsQueryOne)(acSampleQuery);
            const acSample = acSampleResult?.ac_sample || 200;
            // Get ACs completed (achieved >= target)
            const acsCompletedQuery = `
        WITH ac_progress AS (
          SELECT 
            ma.ac_code,
            ma.ac_name,
            ma.agency_id,
            ${acSample} as target_sample,
            COUNT(i.server_id) as achieved_sample
          FROM master_ac ma
          LEFT JOIN interview i ON ma.ac_code = i.ac_code 
            AND i.status IN (10,30,40,50,60,70,80)
            ${agencyFilter?.condition ? `AND i.${agencyFilter.condition.replace('AND ', '').replace('agency_id', 'agency_id')}` : ''}
          WHERE ma.ac_code != 0 
            AND ma.ac_code != 999
          GROUP BY ma.ac_code, ma.ac_name, ma.agency_id
        )
        SELECT COUNT(*) as completed_acs
        FROM ac_progress
        WHERE achieved_sample >= target_sample
      `;
            const acsCompletedResult = await (0, analytics_1.executeAnalyticsQueryOne)(acsCompletedQuery, agencyFilter?.params || []);
            const acsCompleted = acsCompletedResult?.completed_acs || 0;
            // Get ACs in progress (10 < achieved < target)
            const acsInProgressQuery = `
        WITH ac_progress AS (
          SELECT 
            ma.ac_code,
            ma.ac_name,
            ma.agency_id,
            ${acSample} as target_sample,
            COUNT(i.server_id) as achieved_sample
          FROM master_ac ma
          LEFT JOIN interview i ON ma.ac_code = i.ac_code 
            AND i.status IN (10,30,40,50,60,70,80)
            ${agencyFilter?.condition ? `AND i.${agencyFilter.condition.replace('AND ', '').replace('agency_id', 'agency_id')}` : ''}
          WHERE ma.ac_code != 0 
            AND ma.ac_code != 999
          GROUP BY ma.ac_code, ma.ac_name, ma.agency_id
        )
        SELECT COUNT(*) as in_progress_acs
        FROM ac_progress
        WHERE achieved_sample > 10 
          AND achieved_sample < target_sample
      `;
            const acsInProgressResult = await (0, analytics_1.executeAnalyticsQueryOne)(acsInProgressQuery, agencyFilter?.params || []);
            const acsInProgress = acsInProgressResult?.in_progress_acs || 0;
            // Get ACs yet to be initiated (< 10 interviews)
            const acsYetToInitiateQuery = `
        WITH ac_progress AS (
          SELECT 
            ma.ac_code,
            ma.ac_name,
            ma.agency_id,
            COUNT(i.server_id) as achieved_sample
          FROM master_ac ma
          LEFT JOIN interview i ON ma.ac_code = i.ac_code 
            AND i.status IN (10,30,40,50,60,70,80)
            ${agencyFilter?.condition ? `AND i.${agencyFilter.condition.replace('AND ', '').replace('agency_id', 'agency_id')}` : ''}
          WHERE ma.ac_code != 0 
            AND ma.ac_code != 999
          GROUP BY ma.ac_code, ma.ac_name, ma.agency_id
        )
        SELECT COUNT(*) as yet_to_initiate_acs
        FROM ac_progress
        WHERE achieved_sample < 10
      `;
            const acsYetToInitiateResult = await (0, analytics_1.executeAnalyticsQueryOne)(acsYetToInitiateQuery, agencyFilter?.params || []);
            const acsYetToInitiate = acsYetToInitiateResult?.yet_to_initiate_acs || 0;
            // Create summary
            const summary = {
                total_sample: totalSample,
                sample_achieved_numbers: sampleAchieved,
                sample_achieved_percentage: sampleAchievedPercentage,
                acs_completed: acsCompleted,
                acs_in_progress: acsInProgress,
                acs_yet_to_initiate: acsYetToInitiate
            };
            // Get AC-wise progress details
            const acWiseProgressQuery = `
        SELECT 
          ma.ac_code,
          ma.ac_name,
          ma.district_name,
          ${acSample} as target_sample,
          
          -- Valid interviews (status = 10)
          COALESCE(valid_data.valid_count, 0) as valid_interviews,
          
          -- Under QC interviews (status IN 30,40,50,60,70,80)
          COALESCE(underqc_data.underqc_count, 0) as under_qc_interviews,
          
          -- Total valid + under QC
          COALESCE(total_data.total_count, 0) as total_achieved,
          
          -- Rejected interviews (excluding auto-rejections)
          COALESCE(reject_data.reject_count, 0) as rejected_interviews,
          
          -- Completion percentage
          CASE 
            WHEN ${acSample} > 0 AND COALESCE(total_data.total_count, 0) > 0
            THEN ROUND((COALESCE(total_data.total_count, 0) * 100.0) / ${acSample}, 1)
            ELSE 0
          END as completion_percentage

        FROM master_ac ma
        LEFT JOIN (
          SELECT 
            ac_code,
            COUNT(*) as valid_count
          FROM interview 
          WHERE status = 10
          ${agencyFilter?.condition || ''}
          GROUP BY ac_code
        ) valid_data ON ma.ac_code = valid_data.ac_code

        LEFT JOIN (
          SELECT 
            ac_code,
            COUNT(*) as underqc_count
          FROM interview 
          WHERE status IN (30,40,50,60,70,80)
          ${agencyFilter?.condition || ''}
          GROUP BY ac_code
        ) underqc_data ON ma.ac_code = underqc_data.ac_code

        LEFT JOIN (
          SELECT 
            ac_code,
            COUNT(*) as total_count
          FROM interview 
          WHERE status IN (10,30,40,50,60,70,80)
          ${agencyFilter?.condition || ''}
          GROUP BY ac_code
        ) total_data ON ma.ac_code = total_data.ac_code

        LEFT JOIN (
          SELECT 
            ac_code,
            COUNT(*) as reject_count
          FROM interview 
          WHERE status = 20
            AND status_reason_reject NOT IN (21,22,50,24)
          ${agencyFilter?.condition || ''}
          GROUP BY ac_code
        ) reject_data ON ma.ac_code = reject_data.ac_code

        WHERE ma.ac_code != 0 
          AND ma.ac_code != 999
        ORDER BY ma.ac_code ASC
      `;
            const acWiseResults = await (0, analytics_1.executeAnalyticsQuery)(acWiseProgressQuery, [
                ...(agencyFilter?.params || []),
                ...(agencyFilter?.params || []),
                ...(agencyFilter?.params || []),
                ...(agencyFilter?.params || [])
            ]);
            // Process AC-wise data and determine status
            const acWiseProgress = acWiseResults.map((row) => {
                const totalAchieved = row.total_achieved || 0;
                const targetSample = row.target_sample || acSample;
                let status;
                if (totalAchieved >= targetSample) {
                    status = 'completed';
                }
                else if (totalAchieved > 10) {
                    status = 'in_progress';
                }
                else {
                    status = 'yet_to_initiate';
                }
                return {
                    ac_code: row.ac_code,
                    ac_name: row.ac_name,
                    district_name: row.district_name || '',
                    target_sample: targetSample,
                    valid_interviews: row.valid_interviews || 0,
                    under_qc_interviews: row.under_qc_interviews || 0,
                    total_achieved: totalAchieved,
                    rejected_interviews: row.rejected_interviews || 0,
                    completion_percentage: row.completion_percentage || 0,
                    status
                };
            });
            return {
                summary,
                ac_wise_progress: acWiseProgress
            };
        }
        catch (error) {
            this.logError('getDataQuality', error);
            throw error;
        }
    }
}
exports.DataQualityRepository = DataQualityRepository;
