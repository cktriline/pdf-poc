"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcWiseReportRepository = void 0;
const analytics_1 = require("../../database/analytics");
const base_repository_1 = require("../base.repository");
const logger_1 = require("../../utils/logger");
class AcWiseReportRepository extends base_repository_1.BaseRepository {
    async getAcWiseReport() {
        try {
            // Pagination: 20 records per page as per MD file
            const pageSize = 20;
            const page = 1; // Default to first page
            const offset = (page - 1) * pageSize;
            // Main Query for AC Wise Report (as per MD file)
            const mainQuery = `
        SELECT 
          ma.ac_code,
          ma.ac_name,
          ma.district_code,
          ma.district_name,
          ma.pc_code,
          ma.pc_name,
          ma.agency_id,
          a.id as agency_id,
          a.agency_name
        FROM master_ac ma
        LEFT JOIN agency a ON ma.agency_id = a.id
        ORDER BY ma.ac_code ASC
        LIMIT ${pageSize} OFFSET ${offset}
      `;
            const records = await (0, analytics_1.executeAnalyticsQuery)(mainQuery, []);
            // Get total count for pagination
            const countQuery = `
        SELECT COUNT(*) as total_count
        FROM master_ac ma
      `;
            const totalCountResult = await (0, analytics_1.executeAnalyticsQueryOne)(countQuery, []);
            const totalCount = totalCountResult?.total_count || 0;
            // Process records to include calculated fields
            const processedRecords = await Promise.all(records.map(async (record) => {
                // Get sample size for AC (as per MD file logic)
                const acsample = await this.getAcSample(record.ac_code);
                // Get QC Count (total QC assignments)
                const qcCount = await this.getQcCount(record.ac_code);
                // Get completed interviews (status = 60)
                const complete = await this.getComplete(record.ac_code);
                // Get achieved interviews (audio_qc_status = 1)
                const achieved = await this.getAchieved(record.ac_code);
                // Get rejected interviews (audio_qc_status = 2)
                const reject = await this.getReject(record.ac_code);
                // Get under QC interviews (status = 40)
                const underqc = await this.getUnderqc(record.ac_code);
                // Get checker assignments (unique QC IDs)
                const checker = await this.getChecker(record.ac_code);
                // Build agency object
                const agency = {
                    id: record.agency_id || 0,
                    agency_name: record.agency_name || ''
                };
                return {
                    ac_code: record.ac_code,
                    ac_name: record.ac_name,
                    district_code: record.district_code,
                    district_name: record.district_name,
                    pc_code: record.pc_code,
                    pc_name: record.pc_name,
                    agency_id: record.agency_id,
                    agency,
                    acsample,
                    QcCount: qcCount,
                    complete,
                    achieved,
                    reject,
                    underqc,
                    checker
                };
            }));
            const pagination = {
                page,
                pageSize,
                totalCount,
                pageCount: Math.ceil(totalCount / pageSize)
            };
            return {
                data: processedRecords,
                pagination
            };
        }
        catch (error) {
            this.logError('getAcWiseReport', error);
            throw error;
        }
    }
    async getAcSample(acCode) {
        try {
            // As per MD file: Get ac_sample from survey_setting table
            const query = `
        SELECT ac_sample 
        FROM survey_setting 
        LIMIT 1
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryOne)(query, []);
            return result?.ac_sample || 190; // Default sample size as per MD file
        }
        catch (error) {
            logger_1.logger.error('Error getting AC sample:', error);
            return 190; // Default fallback
        }
    }
    async getQcCount(acCode) {
        try {
            // As per MD file: Count all interviews with qc_id for the AC
            const query = `
        SELECT COUNT(qc_id) as qc_count
        FROM interview 
        WHERE ac_code = ?
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryOne)(query, [acCode]);
            return result?.qc_count || 0;
        }
        catch (error) {
            logger_1.logger.error('Error getting QC count:', error);
            return 0;
        }
    }
    async getComplete(acCode) {
        try {
            const query = `
        SELECT COUNT(qc_id) as complete_count
        FROM interview 
        WHERE ac_code = ? AND status = 60
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryOne)(query, [acCode]);
            return result?.complete_count || 0;
        }
        catch (error) {
            logger_1.logger.error('Error getting complete count:', error);
            return 0;
        }
    }
    async getAchieved(acCode) {
        try {
            const query = `
        SELECT COUNT(qc_id) as achieved_count
        FROM interview 
        WHERE ac_code = ? AND audio_qc_status = 1
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryOne)(query, [acCode]);
            return result?.achieved_count || 0;
        }
        catch (error) {
            logger_1.logger.error('Error getting achieved count:', error);
            return 0;
        }
    }
    async getReject(acCode) {
        try {
            const query = `
        SELECT COUNT(qc_id) as reject_count
        FROM interview 
        WHERE ac_code = ? AND audio_qc_status = 2
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryOne)(query, [acCode]);
            return result?.reject_count || 0;
        }
        catch (error) {
            logger_1.logger.error('Error getting reject count:', error);
            return 0;
        }
    }
    async getUnderqc(acCode) {
        try {
            const query = `
        SELECT COUNT(qc_id) as underqc_count
        FROM interview 
        WHERE ac_code = ? AND status = 40
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryOne)(query, [acCode]);
            return result?.underqc_count || 0;
        }
        catch (error) {
            logger_1.logger.error('Error getting under QC count:', error);
            return 0;
        }
    }
    async getChecker(acCode) {
        try {
            const query = `
        SELECT DISTINCT qc_id
        FROM interview 
        WHERE ac_code = ? AND qc_id IS NOT NULL
      `;
            const results = await (0, analytics_1.executeAnalyticsQuery)(query, [acCode]);
            const qcIds = results.map(row => row.qc_id).filter(id => id !== null);
            return qcIds.join(', ');
        }
        catch (error) {
            logger_1.logger.error('Error getting checker assignments:', error);
            return '';
        }
    }
}
exports.AcWiseReportRepository = AcWiseReportRepository;
