"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcDetailsRepository = void 0;
const analytics_1 = require("@/database/analytics");
const logger_1 = require("@/utils/logger");
class AcDetailsRepository {
    /**
     * Get AC details with QC statistics
     * @param qcType - Type of QC (audio or gps)
     */
    async getAcDetails(qcType) {
        logger_1.logger.debug('Getting AC details', { qcType });
        try {
            // Determine which QC status column to use based on type
            const qcStatusColumn = qcType === 'audio' ? 'audio_qc_status' : 'gps_qc_status';
            // Query to get AC details with interview statistics
            const query = `
        SELECT 
          ma.ac_code,
          ma.ac_name,
          COUNT(i.server_id) as total_interviews,
          SUM(CASE WHEN i.qc_id IS NOT NULL AND i.qc_id != 0 THEN 1 ELSE 0 END) as total_assigned,
          SUM(CASE WHEN i.qc_id IS NULL OR i.qc_id = 0 THEN 1 ELSE 0 END) as total_not_assigned,
          SUM(CASE WHEN i.${qcStatusColumn} = 1 THEN 1 ELSE 0 END) as total_pass,
          SUM(CASE WHEN i.${qcStatusColumn} = 2 THEN 1 ELSE 0 END) as total_fail,
          SUM(CASE WHEN i.${qcStatusColumn} = 3 THEN 1 ELSE 0 END) as total_pending
        FROM master_ac ma
        LEFT JOIN interview i ON ma.ac_code = i.ac_code
        GROUP BY ma.ac_code, ma.ac_name
        ORDER BY ma.ac_code ASC
      `;
            const results = await (0, analytics_1.executeAnalyticsQueryNonPrepared)(query, []);
            const acDetails = results.map((row) => ({
                ac_code: row.ac_code,
                ac_name: row.ac_name || '',
                total_interviews: row.total_interviews || 0,
                total_assigned: row.total_assigned || 0,
                total_not_assigned: row.total_not_assigned || 0,
                total_pass: row.total_pass || 0,
                total_fail: row.total_fail || 0,
                total_pending: row.total_pending || 0
            }));
            logger_1.logger.info('AC details retrieved successfully', {
                qcType,
                total_acs: acDetails.length
            });
            return {
                qc_type: qcType,
                data: acDetails,
                total_acs: acDetails.length
            };
        }
        catch (error) {
            logger_1.logger.error('Error getting AC details', { qcType, error });
            throw error;
        }
    }
    /**
     * Get specific AC details by AC code
     * @param acCode - AC code
     * @param qcType - Type of QC (audio or gps)
     */
    async getAcDetailsByCode(acCode, qcType) {
        logger_1.logger.debug('Getting AC details by code', { acCode, qcType });
        try {
            const qcStatusColumn = qcType === 'audio' ? 'audio_qc_status' : 'gps_qc_status';
            const query = `
        SELECT 
          ma.ac_code,
          ma.ac_name,
          COUNT(i.server_id) as total_interviews,
          SUM(CASE WHEN i.qc_id IS NOT NULL AND i.qc_id != 0 THEN 1 ELSE 0 END) as total_assigned,
          SUM(CASE WHEN i.qc_id IS NULL OR i.qc_id = 0 THEN 1 ELSE 0 END) as total_not_assigned,
          SUM(CASE WHEN i.${qcStatusColumn} = 1 THEN 1 ELSE 0 END) as total_pass,
          SUM(CASE WHEN i.${qcStatusColumn} = 2 THEN 1 ELSE 0 END) as total_fail,
          SUM(CASE WHEN i.${qcStatusColumn} = 3 THEN 1 ELSE 0 END) as total_pending
        FROM master_ac ma
        LEFT JOIN interview i ON ma.ac_code = i.ac_code
        WHERE ma.ac_code = ?
        GROUP BY ma.ac_code, ma.ac_name
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryNonPrepared)(query, [acCode]);
            if (!result || result.length === 0) {
                return null;
            }
            const row = result[0];
            return {
                ac_code: row.ac_code,
                ac_name: row.ac_name || '',
                total_interviews: row.total_interviews || 0,
                total_assigned: row.total_assigned || 0,
                total_not_assigned: row.total_not_assigned || 0,
                total_pass: row.total_pass || 0,
                total_fail: row.total_fail || 0,
                total_pending: row.total_pending || 0
            };
        }
        catch (error) {
            logger_1.logger.error('Error getting AC details by code', { acCode, qcType, error });
            throw error;
        }
    }
}
exports.AcDetailsRepository = AcDetailsRepository;
