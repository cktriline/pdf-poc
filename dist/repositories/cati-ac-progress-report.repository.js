"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiAcProgressReportRepository = void 0;
const cati_1 = require("../database/cati");
const logger_1 = require("../utils/logger");
class CatiAcProgressReportRepository {
    CATI_TABLE = 'cati_survey_calling_interview';
    CALL_REPORTS_TABLE = 'call_reports';
    SURVEY_MASTER_AC_TABLE = 'survey_master_ac';
    TELEFORM_USER_TABLE = 'teleform_user';
    /**
     * Build WHERE clause from filters
     */
    buildWhereClause(filters) {
        const conditions = [];
        const params = [];
        if (filters.ac_code) {
            conditions.push('sma.ac_code = ?');
            params.push(filters.ac_code);
        }
        if (filters.ac_name) {
            conditions.push('sma.ac_name LIKE ?');
            params.push(`%${filters.ac_name}%`);
        }
        if (filters.date) {
            conditions.push('DATE(csi.generate_date) = ?');
            params.push(filters.date);
        }
        else if (filters.start_date && filters.end_date) {
            conditions.push('DATE(csi.generate_date) BETWEEN ? AND ?');
            params.push(filters.start_date, filters.end_date);
        }
        else if (filters.start_date) {
            conditions.push('DATE(csi.generate_date) >= ?');
            params.push(filters.start_date);
        }
        else if (filters.end_date) {
            conditions.push('DATE(csi.generate_date) <= ?');
            params.push(filters.end_date);
        }
        const clause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
        return { clause, params };
    }
    /**
     * Normalize phone number - remove first 2 digits if 12 digits, keep as is for other lengths
     */
    normalizePhoneNumber(phone) {
        if (!phone)
            return '';
        // Remove any non-digit characters
        const cleanPhone = phone.replace(/\D/g, '');
        // If 12 digits, remove first 2 digits
        if (cleanPhone.length === 12) {
            return cleanPhone.substring(2);
        }
        // For all other lengths (10 digits, 11 digits, etc.), keep as is
        return cleanPhone;
    }
    /**
     * Get CATI AC progress report
     */
    async getCatiAcProgressReport(filters = {}) {
        logger_1.logger.debug('Fetching CATI AC progress report', { filters });
        try {
            const { clause, params } = this.buildWhereClause(filters);
            const query = `
        SELECT 
          sma.ac_code,
          sma.ac_name,
          sma.district_name,
          COALESCE(SUM(csi.call_attempt), 0) as call_attempt,
          COALESCE(COUNT(CASE WHEN cr.talk_duration >= 30 THEN 1 END), 0) as call_connected,
          COALESCE(COUNT(CASE WHEN cr.talk_duration >= 180 THEN 1 END), 0) as success,
          COALESCE(COUNT(cr.id), 0) as total_records
        FROM ${this.SURVEY_MASTER_AC_TABLE} sma
        LEFT JOIN ${this.CATI_TABLE} csi ON sma.ac_code = csi.ac_code
        LEFT JOIN ${this.CALL_REPORTS_TABLE} cr ON (
          CASE 
            WHEN LENGTH(cr.customer_number) = 12 THEN SUBSTRING(cr.customer_number, 3)
            ELSE cr.customer_number
          END = csi.phone
          AND DATE(cr.created_at) = DATE(csi.generate_date)
        )
        ${clause}
        GROUP BY sma.ac_code, sma.ac_name, sma.district_name
        ORDER BY sma.ac_code
      `;
            const results = await (0, cati_1.executeCatiQuery)(query, params);
            const progressReports = results.map((row) => ({
                ac_code: parseInt(row.ac_code) || 0,
                ac_name: row.ac_name || '',
                district_name: row.district_name || '',
                call_attempt: parseInt(row.call_attempt) || 0,
                call_connected: parseInt(row.call_connected) || 0,
                success: parseInt(row.success) || 0,
                total_records: parseInt(row.total_records) || 0,
            }));
            logger_1.logger.debug('CATI AC progress report calculated successfully', {
                total_ac: progressReports.length
            });
            return progressReports;
        }
        catch (error) {
            logger_1.logger.error('Error fetching CATI AC progress report', { filters, error });
            throw error;
        }
    }
    /**
     * Get CATI AC progress report without parameters (all ACs)
     */
    async getAllCatiAcProgressReport() {
        logger_1.logger.debug('Fetching all CATI AC progress report');
        try {
            const query = `
        SELECT 
          sma.ac_code,
          sma.ac_name,
          sma.district_name,
          COALESCE(SUM(csi.call_attempt), 0) as call_attempt,
          COALESCE(COUNT(CASE WHEN cr.talk_duration >= 30 THEN 1 END), 0) as call_connected,
          COALESCE(COUNT(CASE WHEN cr.talk_duration >= 180 THEN 1 END), 0) as success,
          COALESCE(COUNT(cr.id), 0) as total_records
        FROM ${this.SURVEY_MASTER_AC_TABLE} sma
        LEFT JOIN ${this.CATI_TABLE} csi ON sma.ac_code = csi.ac_code
        LEFT JOIN ${this.CALL_REPORTS_TABLE} cr ON (
          CASE 
            WHEN LENGTH(cr.customer_number) = 12 THEN SUBSTRING(cr.customer_number, 3)
            ELSE cr.customer_number
          END = csi.phone
          AND DATE(cr.created_at) = DATE(csi.generate_date)
        )
        GROUP BY sma.ac_code, sma.ac_name, sma.district_name
        ORDER BY sma.ac_code
      `;
            const results = await (0, cati_1.executeCatiQuery)(query, []);
            const progressReports = results.map((row) => ({
                ac_code: parseInt(row.ac_code) || 0,
                ac_name: row.ac_name || '',
                district_name: row.district_name || '',
                call_attempt: parseInt(row.call_attempt) || 0,
                call_connected: parseInt(row.call_connected) || 0,
                success: parseInt(row.success) || 0,
                total_records: parseInt(row.total_records) || 0,
            }));
            logger_1.logger.debug('All CATI AC progress report calculated successfully', {
                total_ac: progressReports.length
            });
            return progressReports;
        }
        catch (error) {
            logger_1.logger.error('Error fetching all CATI AC progress report', { error });
            throw error;
        }
    }
}
exports.CatiAcProgressReportRepository = CatiAcProgressReportRepository;
