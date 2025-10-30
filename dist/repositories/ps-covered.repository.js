"use strict";
/**
 * PS Covered Repository
 * PRIMARY USED IN PMT DASHBOARD - Data access layer for PS Covered functionality
 * Based on comprehensive API documentation from pscoverd.md
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PSCoveredRepository = void 0;
const ps_covered_interfaces_1 = require("../interfaces/ps-covered.interfaces");
const analytics_1 = require("../database/analytics");
const base_repository_1 = require("./base.repository");
class PSCoveredRepository extends base_repository_1.BaseRepository {
    async getPSCoveredReport(filters) {
        try {
            const { ps_covered, report_days = 'all', custom_date, custom_date_end, district_code, ac_code, pc_code, interviewer_id, supervisor_id, enumerator_id, mandal_id, agency_id, is_ppm_user } = filters;
            // Build base WHERE conditions
            const baseConditions = this.buildBaseConditions(report_days, custom_date, custom_date_end, agency_id, is_ppm_user);
            // Get PS Covered configuration
            const psCoveredConfig = ps_covered_interfaces_1.PS_COVERED_QUERY_CONFIGS[ps_covered];
            if (!psCoveredConfig) {
                throw new Error(`Invalid PS covered type: ${ps_covered}`);
            }
            // Build the main PS Covered query based on MD documentation
            const psList = await this.getPSCoveredList(baseConditions, psCoveredConfig, filters);
            // Get detailed metrics for each PS
            const psListWithDetails = await this.getPSCoveredDetails(psList, baseConditions, filters);
            // Get title based on PS covered type
            const psCoveredType = ps_covered_interfaces_1.PS_COVERED_TYPES.find(type => type.value === ps_covered);
            const title = psCoveredType ? psCoveredType.label : 'PS Covered Report';
            return {
                title,
                ps_covered_type: ps_covered,
                total_ps_covered: psListWithDetails.length,
                ps_list: psListWithDetails,
                applied_filters: filters
            };
        }
        catch (error) {
            this.logError('getPSCoveredReport', error);
            throw error;
        }
    }
    buildBaseConditions(report_days, custom_date, custom_date_end, agency_id, is_ppm_user) {
        let conditions = '1=1';
        // Agency filtering - only apply if user is not PPM
        if (!is_ppm_user && agency_id !== undefined && agency_id !== null) {
            conditions += ` AND agency_id = ${agency_id}`;
        }
        // Date filtering based on report_days - Based on MD documentation
        if (report_days && report_days !== 'all') {
            switch (report_days) {
                case 'yesterday':
                    conditions += ` AND interview_date = '${this.getDateString(-1)}'`;
                    break;
                case 'dby': // day before yesterday
                    conditions += ` AND interview_date = '${this.getDateString(-2)}'`;
                    break;
                case 'custom':
                    if (custom_date && custom_date_end) {
                        conditions += ` AND interview_date >= '${custom_date}' AND interview_date <= '${custom_date_end}'`;
                    }
                    break;
                case 'l3': // last 3 days
                    conditions += ` AND interview_date >= '${this.getDateString(-3)}' AND interview_date < '${this.getDateString(0)}'`;
                    break;
                case 'l7': // last 7 days
                    conditions += ` AND interview_date >= '${this.getDateString(-7)}' AND interview_date < '${this.getDateString(0)}'`;
                    break;
                case 'l15': // last 15 days
                    conditions += ` AND interview_date >= '${this.getDateString(-15)}' AND interview_date < '${this.getDateString(0)}'`;
                    break;
                case 'currentmonth':
                    const firstDayOfMonth = new Date().toISOString().slice(0, 7) + '-01';
                    conditions += ` AND interview_date >= '${firstDayOfMonth}' AND interview_date < '${this.getDateString(0)}'`;
                    break;
                default: // today
                    conditions += ` AND interview_date = '${this.getDateString(0)}'`;
                    break;
            }
        }
        return conditions;
    }
    getDateString(daysOffset) {
        const date = new Date();
        date.setDate(date.getDate() + daysOffset);
        return date.toISOString().split('T')[0];
    }
    async getPSCoveredList(baseConditions, psCoveredConfig, filters) {
        const { district_code, ac_code, pc_code, interviewer_id, supervisor_id, enumerator_id, mandal_id } = filters;
        // Build additional filters
        let additionalFilters = '';
        if (district_code && district_code !== 'all') {
            additionalFilters += ` AND district_code = '${district_code}'`;
        }
        if (ac_code) {
            additionalFilters += ` AND ac_code = ${ac_code}`;
        }
        if (pc_code && pc_code !== 'all') {
            additionalFilters += ` AND pc_code = '${pc_code}'`;
        }
        if (interviewer_id && interviewer_id !== 'all') {
            additionalFilters += ` AND interviewer_id = '${interviewer_id}'`;
        }
        if (supervisor_id && supervisor_id !== 'all') {
            additionalFilters += ` AND supervisor_id = '${supervisor_id}'`;
        }
        if (enumerator_id && enumerator_id !== 'all') {
            additionalFilters += ` AND enumerator_id = '${enumerator_id}'`;
        }
        if (mandal_id && mandal_id !== 'all') {
            additionalFilters += ` AND mandal_id = '${mandal_id}'`;
        }
        // Build the query based on PS covered type - Based on MD documentation
        let query = `
      ${psCoveredConfig.base_query}
      FROM interview
      WHERE ${baseConditions}
      ${additionalFilters}
    `;
        // Add status filter if specified
        if (psCoveredConfig.status_filter) {
            query += ` AND ${psCoveredConfig.status_filter}`;
        }
        // Add GROUP BY and HAVING clauses
        query += ` ${psCoveredConfig.group_by_clause}`;
        if (psCoveredConfig.having_clause) {
            query += ` ${psCoveredConfig.having_clause}`;
        }
        query += ` ORDER BY ps_code ASC`;
        const results = await (0, analytics_1.executeAnalyticsQuery)(query);
        return results.map((row) => ({
            ps_code: row.ps_code,
            district_code: row.district_code || '',
            ac_code: row.ac_code || '',
            pc_code: row.pc_code || ''
        }));
    }
    async getPSCoveredDetails(psList, baseConditions, filters) {
        const { district_code, ac_code, pc_code, interviewer_id, supervisor_id, enumerator_id, mandal_id } = filters;
        // Build additional filters
        let additionalFilters = '';
        if (district_code && district_code !== 'all') {
            additionalFilters += ` AND district_code = '${district_code}'`;
        }
        if (ac_code) {
            additionalFilters += ` AND ac_code = ${ac_code}`;
        }
        if (pc_code && pc_code !== 'all') {
            additionalFilters += ` AND pc_code = '${pc_code}'`;
        }
        if (interviewer_id && interviewer_id !== 'all') {
            additionalFilters += ` AND interviewer_id = '${interviewer_id}'`;
        }
        if (supervisor_id && supervisor_id !== 'all') {
            additionalFilters += ` AND supervisor_id = '${supervisor_id}'`;
        }
        if (enumerator_id && enumerator_id !== 'all') {
            additionalFilters += ` AND enumerator_id = '${enumerator_id}'`;
        }
        if (mandal_id && mandal_id !== 'all') {
            additionalFilters += ` AND mandal_id = '${mandal_id}'`;
        }
        const psListWithDetails = [];
        for (let i = 0; i < psList.length; i++) {
            const ps = psList[i];
            // Get detailed metrics for this PS - Based on MD documentation
            const detailQuery = `
        SELECT 
          '${ps.ps_code}' as ps_code,
          (SELECT COUNT(DISTINCT interviewer_id) FROM interview WHERE ${baseConditions} AND ps_code = '${ps.ps_code}' ${additionalFilters}) as no_of_interviewers_worked,
          (SELECT COUNT(server_id) FROM interview WHERE ${baseConditions} AND ps_code = '${ps.ps_code}' ${additionalFilters}) as completed_interviews,
          (SELECT COUNT(server_id) FROM interview WHERE ${baseConditions} AND ps_code = '${ps.ps_code}' AND status = 10 ${additionalFilters}) as valid_interviews,
          (SELECT COUNT(server_id) FROM interview WHERE ${baseConditions} AND ps_code = '${ps.ps_code}' AND (status = 30 OR status = 40) ${additionalFilters}) as interviews_under_qc,
          (SELECT COUNT(server_id) FROM interview WHERE ${baseConditions} AND ps_code = '${ps.ps_code}' AND status = 20 ${additionalFilters}) as rejected_interviews
      `;
            const detailResult = await (0, analytics_1.executeAnalyticsQuery)(detailQuery);
            const details = detailResult[0] || {};
            // Get interviewer details for this PS
            const interviewerQuery = `
        SELECT 
          interviewer_id,
          COUNT(server_id) as full_interviews
        FROM interview 
        WHERE ${baseConditions} AND ps_code = '${ps.ps_code}' ${additionalFilters}
        GROUP BY interviewer_id
        ORDER BY full_interviews DESC
      `;
            const interviewerResults = await (0, analytics_1.executeAnalyticsQuery)(interviewerQuery);
            const interviewers = interviewerResults.map((row) => ({
                interviewer_id: row.interviewer_id,
                full_interviews: row.full_interviews
            }));
            psListWithDetails.push({
                sr_no: i + 1,
                ps_code: ps.ps_code,
                no_of_interviewers_worked: details.no_of_interviewers_worked || 0,
                completed_interviews: details.completed_interviews || 0,
                valid_interviews: details.valid_interviews || 0,
                interviews_under_qc: details.interviews_under_qc || 0,
                rejected_interviews: details.rejected_interviews || 0,
                interviewers
            });
        }
        return psListWithDetails;
    }
    async getPSCoveredTypes() {
        try {
            // Return the predefined PS covered types from the interface
            return ps_covered_interfaces_1.PS_COVERED_TYPES;
        }
        catch (error) {
            this.logError('getPSCoveredTypes', error);
            throw error;
        }
    }
}
exports.PSCoveredRepository = PSCoveredRepository;
