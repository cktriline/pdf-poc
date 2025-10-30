"use strict";
/**
 * QC User Progress Repository
 * PRIMARY USED IN PMT DASHBOARD - Data access layer for QC User Progress functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.QCUserProgressRepository = void 0;
const analytics_1 = require("../../database/analytics");
const base_repository_1 = require("../base.repository");
class QCUserProgressRepository extends base_repository_1.BaseRepository {
    async getQCUserProgress(filters) {
        try {
            const { qc_id, telecaller_status = 1, report_type = 'summary', custom_date, custom_date_end, qc_complete_date } = filters;
            if (report_type === 'summary') {
                return await this.getSummaryReport(filters);
            }
            else {
                return await this.getDetailReport(filters);
            }
        }
        catch (error) {
            this.logError('getQCUserProgress', error);
            throw error;
        }
    }
    async getSummaryReport(filters) {
        const { qc_id, telecaller_status = 1, custom_date, custom_date_end } = filters;
        // Build date filter for statistics queries
        let dateFilter = '1=1'; // Default: no date filter
        if (custom_date && custom_date_end) {
            dateFilter = `(audio_qc_complete_date BETWEEN '${custom_date}' AND '${custom_date_end}')`;
        }
        // Main query to get QC users
        const whereConditions = [];
        const queryParams = [];
        whereConditions.push('qc_user.status = ?');
        queryParams.push(telecaller_status);
        if (qc_id) {
            whereConditions.push('qc_user.qc_id = ?');
            queryParams.push(qc_id);
        }
        const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';
        const mainQuery = `
      SELECT 
        qc_user.id,
        qc_user.qc_id,
        qc_user.name,
        qc_user.mobile_number,
        qc_user.audio,
        qc_user.gps,
        qc_user.tele,
        qc_user.agency_id,
        qc_user.status
      FROM qc_user 
      ${whereClause}
      ORDER BY qc_user.qc_id ASC
    `;
        const results = await (0, analytics_1.executeAnalyticsQuery)(mainQuery, queryParams);
        // Process results and get statistics for each QC user
        const summaryRows = [];
        for (const row of results) {
            // Get statistics for this QC user
            const statistics = await this.getQCUserStatistics(row.qc_id, dateFilter);
            const summaryRow = {
                qc_id: row.qc_id,
                name: row.name || '',
                mobile_number: row.mobile_number || '',
                audio: row.audio || 0,
                gps: row.gps || 0,
                tele: row.tele || 0,
                agency_id: row.agency_id || 0,
                status: row.status === 1 ? 'Active' : 'Inactive',
                statistics
            };
            summaryRows.push(summaryRow);
        }
        // Create pagination info
        const pagination = {
            totalCount: summaryRows.length,
            pageCount: 1,
            currentPage: 1,
            perPage: false
        };
        return {
            data: summaryRows,
            pagination,
            summary: `Showing 1-${summaryRows.length} of ${summaryRows.length} results`,
            report_type: 'summary',
            filters_applied: filters
        };
    }
    async getDetailReport(filters) {
        const { qc_id, telecaller_status = 1, qc_complete_date } = filters;
        // First, get ALL QC users (this is critical for detail reports)
        const qcUsersQuery = `
      SELECT qc_id 
      FROM qc_user 
      WHERE status = ?
    `;
        const qcUsers = await (0, analytics_1.executeAnalyticsQuery)(qcUsersQuery, [telecaller_status]);
        const qcIds = qcUsers.map((user) => user.qc_id);
        if (qcIds.length === 0) {
            qcIds.push(0); // Prevent empty IN clause
        }
        // Build the detail query
        const whereConditions = [];
        const queryParams = [];
        // Base condition: QC activities
        whereConditions.push('(i.tele_qc IN (1,2) OR i.audio_qc IN (1,2))');
        // Include ALL QC users
        const qcIdsPlaceholder = qcIds.map(() => '?').join(',');
        whereConditions.push(`(i.qc_id IN (${qcIdsPlaceholder}) OR i.tele_qc_id IN (${qcIdsPlaceholder}) OR i.audio_qc_id IN (${qcIdsPlaceholder}))`);
        queryParams.push(...qcIds, ...qcIds, ...qcIds);
        // Additional filtering: if specific qc_id is provided, it acts as an additional filter
        if (qc_id) {
            whereConditions.push('(i.qc_id = ? OR i.tele_qc_id = ? OR i.audio_qc_id = ?)');
            queryParams.push(qc_id, qc_id, qc_id);
        }
        // Date filtering for detail reports
        if (qc_complete_date) {
            whereConditions.push('(i.tele_qc_complete_date = ? OR i.audio_qc_complete_date = ?)');
            queryParams.push(qc_complete_date, qc_complete_date);
        }
        const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';
        const detailQuery = `
      SELECT 
        i.qc_id,
        i.interview_date,
        qu.name as caller_name
      FROM interview i
      LEFT JOIN qc_user qu ON i.qc_id = qu.qc_id
      ${whereClause}
      GROUP BY i.qc_id, i.interview_date, qu.name
      HAVING count(1) > 0
      ORDER BY i.interview_date DESC, i.qc_id DESC
    `;
        const results = await (0, analytics_1.executeAnalyticsQuery)(detailQuery, queryParams);
        // Process results and get statistics for each QC user and date combination
        const detailRows = [];
        for (const row of results) {
            // Get statistics for this QC user and date
            // Format the date properly for MySQL (YYYY-MM-DD format)
            const formattedDate = new Date(row.interview_date).toISOString().split('T')[0];
            const dateFilter = `audio_qc_complete_date = '${formattedDate}'`;
            const statistics = await this.getQCUserStatistics(row.qc_id, dateFilter);
            const detailRow = {
                qc_id: row.qc_id,
                caller_name: row.caller_name || '',
                interview_date: row.interview_date,
                statistics
            };
            detailRows.push(detailRow);
        }
        // Create pagination info
        const pagination = {
            totalCount: detailRows.length,
            pageCount: 1,
            currentPage: 1,
            perPage: 100
        };
        return {
            data: detailRows,
            pagination,
            summary: `Showing 1-${detailRows.length} of ${detailRows.length} results`,
            report_type: 'detail',
            filters_applied: filters
        };
    }
    async getQCUserStatistics(qcId, dateFilter) {
        try {
            const statisticsQuery = `
        SELECT 
          (SELECT COUNT(*) FROM interview 
           WHERE audio_qc_id = ? 
           AND audio_qc = 2 
           AND (${dateFilter})) as 'audio_qc_completed',
          
          (SELECT COUNT(*) FROM interview 
           WHERE audio_qc_id = ? 
           AND audio_qc = 2 
           AND audio_qc_status = 1 
           AND (${dateFilter})) as 'audio_qc_pass',
          
          (SELECT COUNT(*) FROM interview 
           WHERE audio_qc_id = ? 
           AND audio_qc = 2 
           AND audio_qc_status = 2 
           AND (${dateFilter})) as 'audio_qc_fail',
          
          (SELECT COUNT(*) FROM interview 
           WHERE audio_qc_id = ? 
           AND audio_qc = 2 
           AND audio_qc_status = 2 
           AND audio1_status IN (0, 2) 
           AND (${dateFilter})) as 'audio_qc_fail_blank_audio',
          
          (SELECT COUNT(*) FROM interview 
           WHERE audio_qc_id = ? 
           AND audio_qc = 2 
           AND audio_qc_status = 2 
           AND audio1_status = 3 
           AND (${dateFilter})) as 'audio_qc_fail_irrelevant'
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryOne)(statisticsQuery, [qcId, qcId, qcId, qcId, qcId]);
            return {
                audio_qc_completed: result?.audio_qc_completed || 0,
                audio_qc_pass: result?.audio_qc_pass || 0,
                audio_qc_fail: result?.audio_qc_fail || 0,
                audio_qc_fail_blank_audio: result?.audio_qc_fail_blank_audio || 0,
                audio_qc_fail_irrelevant: result?.audio_qc_fail_irrelevant || 0
            };
        }
        catch (error) {
            this.logError('getQCUserStatistics', error);
            // Return default statistics on error
            return {
                audio_qc_completed: 0,
                audio_qc_pass: 0,
                audio_qc_fail: 0,
                audio_qc_fail_blank_audio: 0,
                audio_qc_fail_irrelevant: 0
            };
        }
    }
}
exports.QCUserProgressRepository = QCUserProgressRepository;
