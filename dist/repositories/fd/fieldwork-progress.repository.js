"use strict";
/**
 * Fieldwork Progress Repository
 * Based on fieldwork_progress.md documentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.FieldworkProgressRepository = void 0;
const analytics_1 = require("../../database/analytics");
class FieldworkProgressRepository {
    /**
     * Get state-level progress (AC with code 0)
     */
    async getStateProgress() {
        const query = `
      SELECT 
        sample_target,
        interviews_attempted,
        valid_underqc_achived,
        progress_completion_per
      FROM master_ac 
      WHERE ac_code = 0
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query);
        return result[0] || null;
    }
    /**
     * Get AC progress counts by status
     */
    async getACProgressCounts() {
        const query = `
      SELECT 
        progress_status,
        COUNT(*) as count
      FROM master_ac 
      WHERE ac_code != 0
      GROUP BY progress_status
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query);
        const statusCounts = {
            completed: 0,
            in_progress: 0,
            yet_to_begin: 0,
            total: 0
        };
        result.forEach(row => {
            statusCounts.total += row.count;
            switch (row.progress_status) {
                case 1:
                    statusCounts.completed = row.count;
                    break;
                case 2:
                    statusCounts.in_progress = row.count;
                    break;
                case 3:
                    statusCounts.yet_to_begin = row.count;
                    break;
            }
        });
        return statusCounts;
    }
    /**
     * Get individual AC progress details
     */
    async getACProgressDetails() {
        const query = `
      SELECT 
        ma.ac_code,
        ma.ac_name,
        mp.pc_name,
        ma.sample_target,
        ma.valid_underqc_achived,
        ma.progress_completion_per,
        ma.progress_status
      FROM master_ac ma
      LEFT JOIN master_pc mp ON ma.pc_code = mp.pc_code
      WHERE ma.ac_code != 0
      ORDER BY ma.ac_code ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query);
    }
    /**
     * Get ACs within specific PC
     */
    async getACsByPC(pcCode) {
        const query = `
      SELECT 
        ma.ac_code,
        ma.ac_name,
        mp.pc_name,
        ma.sample_target,
        ma.valid_underqc_achived,
        ma.progress_completion_per,
        ma.progress_status
      FROM master_ac ma
      LEFT JOIN master_pc mp ON ma.pc_code = mp.pc_code
      WHERE ma.ac_code != 0 AND ma.pc_code = ?
      ORDER BY ma.ac_code ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query, [pcCode]);
    }
    /**
     * Get ACs within specific District
     */
    async getACsByDistrict(districtCode) {
        const query = `
      SELECT 
        ma.ac_code,
        ma.ac_name,
        mp.pc_name,
        ma.sample_target,
        ma.valid_underqc_achived,
        ma.progress_completion_per,
        ma.progress_status
      FROM master_ac ma
      LEFT JOIN master_pc mp ON ma.pc_code = mp.pc_code
      WHERE ma.ac_code != 0 AND ma.district_code = ?
      ORDER BY ma.ac_code ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query, [districtCode]);
    }
    /**
     * Get PC progress counts by status
     */
    async getPCProgressCounts() {
        const query = `
      SELECT 
        progress_status,
        COUNT(*) as count
      FROM master_pc 
      WHERE pc_code != 0
      GROUP BY progress_status
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query);
        const statusCounts = {
            completed: 0,
            in_progress: 0,
            yet_to_begin: 0,
            total: 0
        };
        result.forEach(row => {
            statusCounts.total += row.count;
            switch (row.progress_status) {
                case 1:
                    statusCounts.completed = row.count;
                    break;
                case 2:
                    statusCounts.in_progress = row.count;
                    break;
                case 3:
                    statusCounts.yet_to_begin = row.count;
                    break;
            }
        });
        return statusCounts;
    }
    /**
     * Get individual PC progress details
     */
    async getPCProgressDetails() {
        const query = `
      SELECT 
        pc_code,
        pc_name,
        sample_target,
        valid_underqc_achived,
        progress_completion_per,
        progress_status
      FROM master_pc 
      WHERE pc_code != 0
      ORDER BY pc_code ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query);
    }
    /**
     * Get specific PC details
     */
    async getPCByCode(pcCode) {
        const query = `
      SELECT 
        pc_code,
        pc_name,
        sample_target,
        valid_underqc_achived,
        progress_completion_per,
        progress_status
      FROM master_pc 
      WHERE pc_code = ?
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query, [pcCode]);
        return result[0] || null;
    }
    /**
     * Get District progress counts by status
     */
    async getDistrictProgressCounts() {
        const query = `
      SELECT 
        progress_status,
        COUNT(*) as count
      FROM master_district 
      WHERE district_code != 0
      GROUP BY progress_status
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query);
        const statusCounts = {
            completed: 0,
            in_progress: 0,
            yet_to_begin: 0,
            total: 0
        };
        result.forEach(row => {
            statusCounts.total += row.count;
            switch (row.progress_status) {
                case 1:
                    statusCounts.completed = row.count;
                    break;
                case 2:
                    statusCounts.in_progress = row.count;
                    break;
                case 3:
                    statusCounts.yet_to_begin = row.count;
                    break;
            }
        });
        return statusCounts;
    }
    /**
     * Get individual District progress details
     */
    async getDistrictProgressDetails() {
        const query = `
      SELECT 
        district_code,
        district,
        sample_target,
        valid_underqc_achived,
        progress_completion_per,
        progress_status
      FROM master_district 
      WHERE district_code != 0
      ORDER BY district_code ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query);
    }
    /**
     * Get specific District details
     */
    async getDistrictByCode(districtCode) {
        const query = `
      SELECT 
        district_code,
        district,
        sample_target,
        valid_underqc_achived,
        progress_completion_per,
        progress_status
      FROM master_district 
      WHERE district_code = ?
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query, [districtCode]);
        return result[0] || null;
    }
    /**
     * Get Districts within specific Zone
     */
    async getDistrictsByZone(zoneCode) {
        const query = `
      SELECT 
        md.district_code,
        md.district,
        md.sample_target,
        md.valid_underqc_achived,
        md.progress_completion_per,
        md.progress_status
      FROM master_district md
      WHERE md.district_code != 0 
        AND md.district_code IN (
          SELECT district_code 
          FROM master_ac 
          WHERE zone_code = ?
        )
      ORDER BY md.district_code ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query, [zoneCode]);
    }
    /**
     * Get Zone progress counts by status
     */
    async getZoneProgressCounts() {
        const query = `
      SELECT 
        progress_status,
        COUNT(*) as count
      FROM master_region 
      WHERE region_code != 0
      GROUP BY progress_status
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query);
        const statusCounts = {
            completed: 0,
            in_progress: 0,
            yet_to_begin: 0,
            total: 0
        };
        result.forEach(row => {
            statusCounts.total += row.count;
            switch (row.progress_status) {
                case 1:
                    statusCounts.completed = row.count;
                    break;
                case 2:
                    statusCounts.in_progress = row.count;
                    break;
                case 3:
                    statusCounts.yet_to_begin = row.count;
                    break;
            }
        });
        return statusCounts;
    }
    /**
     * Get individual Zone progress details
     */
    async getZoneProgressDetails() {
        const query = `
      SELECT 
        region_code,
        region_name,
        sample_target,
        valid_underqc_achived,
        progress_completion_per,
        progress_status
      FROM master_region 
      WHERE region_code != 0
      ORDER BY region_code ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query);
    }
    /**
     * Get specific Zone details
     */
    async getZoneByCode(zoneCode) {
        const query = `
      SELECT 
        region_code,
        region_name,
        sample_target,
        valid_underqc_achived,
        progress_completion_per,
        progress_status
      FROM master_region 
      WHERE region_code = ?
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query, [zoneCode]);
        return result[0] || null;
    }
    /**
     * Get polling station progress for specific AC
     */
    async getPollingStationProgress(acCode) {
        const query = `
      SELECT 
        ps.polling_station_no,
        ps.polling_station_name,
        ps.pssample as sample_target,
        COUNT(i.server_id) as valid_underqc_achived,
        CASE 
          WHEN ps.pssample > 0 THEN 
            ROUND((COUNT(i.server_id) * 100) / ps.pssample, 0)
          ELSE 0 
        END as percentage_completion
      FROM master_polling_station ps
      LEFT JOIN interview i ON ps.polling_station_no = i.ps_code 
        AND i.status IN (10, 30, 40, 50, 60, 70, 80)
      WHERE ps.ac_code = ?
        AND (ps.polling_station_no != 0 AND ps.polling_station_no != 999)
      GROUP BY ps.polling_station_no, ps.polling_station_name, ps.pssample
      ORDER BY ps.polling_station_no ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query, [acCode]);
    }
    /**
     * Get daily interview progress for line chart
     */
    async getDailyProgressData() {
        const query = `
      SELECT 
        interview_date,
        SUM(total_interview) as total_interview,
        SUM(valid_interview + underqc_interview) as valid_interview
      FROM enumerator_progress 
      GROUP BY interview_date
      ORDER BY interview_date ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query);
    }
    /**
     * Get total target sample across all ACs
     */
    async getTotalTargetSample() {
        const query = `
      SELECT SUM(sample_target) as total_target
      FROM master_ac 
      WHERE ac_code != 0
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query);
        return result[0]?.total_target || 0;
    }
    /**
     * Get total interviews attempted
     */
    async getTotalInterviewsAttempted() {
        const query = `
      SELECT SUM(interviews_attempted) as total_attempted
      FROM master_ac 
      WHERE ac_code != 0
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query);
        return result[0]?.total_attempted || 0;
    }
    /**
     * Get total valid under QC interviews achieved
     */
    async getTotalValidUnderQCInterviews() {
        const query = `
      SELECT SUM(valid_underqc_achived) as total_achieved
      FROM master_ac 
      WHERE ac_code != 0
    `;
        const result = await (0, analytics_1.executeAnalyticsQuery)(query);
        return result[0]?.total_achieved || 0;
    }
}
exports.FieldworkProgressRepository = FieldworkProgressRepository;
