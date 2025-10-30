"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GpsMapRepository = void 0;
const analytics_1 = require("../../database/analytics");
const gps_map_interfaces_1 = require("../../interfaces/dataquality/gps-map.interfaces");
const logger_1 = require("../../utils/logger");
/**
 * GPS Map Repository
 * Handles data access for GPS mapping functionality
 */
class GpsMapRepository {
    /**
     * Get GPS map data with interview markers
     * Implements the same logic as PHP gpssearch method
     */
    async getGpsMapData(params) {
        try {
            const { limit = 2000, offset = 0 } = params;
            // Build the query based on PHP implementation
            let query = `
        SELECT 
          \`server_id\`, 
          \`gps\`, 
          \`status\`, 
          \`app_instance_id\`, 
          \`start_time\`,
          \`interviewer_id\`,
          \`user_id\`,
          \`interview_date\`,
          \`ac_code\`,
          \`ps_code\`,
          \`status_reason_reject\`,
          \`server_date\`,
          \`agency_id\`
        FROM \`interview\`
      `;
            const queryParams = [];
            const conditions = [];
            // Apply exact match filters (matching PHP andFilterWhere logic)
            if (params.server_id) {
                conditions.push('`server_id` = ?');
                queryParams.push(params.server_id);
            }
            if (params.agency_id) {
                conditions.push('`agency_id` = ?');
                queryParams.push(params.agency_id);
            }
            if (params.ac_code) {
                conditions.push('`ac_code` = ?');
                queryParams.push(params.ac_code);
            }
            if (params.status !== undefined) {
                conditions.push('`status` = ?');
                queryParams.push(params.status);
            }
            if (params.status_reason_reject !== undefined) {
                conditions.push('`status_reason_reject` = ?');
                queryParams.push(params.status_reason_reject);
            }
            if (params.interviewer_id) {
                conditions.push('`interviewer_id` = ?');
                queryParams.push(params.interviewer_id);
            }
            if (params.user_id) {
                conditions.push('`user_id` = ?');
                queryParams.push(params.user_id);
            }
            if (params.ps_code) {
                conditions.push('`ps_code` = ?');
                queryParams.push(params.ps_code);
            }
            // Apply LIKE filters (matching PHP andFilterWhere LIKE logic)
            if (params.interview_date) {
                conditions.push('`interview_date` LIKE ?');
                queryParams.push(`%${params.interview_date}%`);
            }
            // Add WHERE clause if conditions exist
            if (conditions.length > 0) {
                query += ` WHERE ${conditions.join(' AND ')}`;
            }
            // Order by app_instance_id ascending (matching PHP implementation)
            query += ` ORDER BY \`app_instance_id\` ASC`;
            // Add limit and offset
            query += ` LIMIT ${limit} OFFSET ${offset}`;
            logger_1.logger.info('GPS Map Query:', { query, queryParams });
            const results = await (0, analytics_1.executeAnalyticsQuery)(query, queryParams);
            // Get total count for pagination
            const countQuery = this.buildCountQuery(params);
            const countResult = await (0, analytics_1.executeAnalyticsQuery)(countQuery, queryParams);
            const totalCount = countResult[0]?.total || 0;
            return {
                data: results,
                total_count: totalCount,
                limit,
                offset
            };
        }
        catch (error) {
            logger_1.logger.error('Error in getGpsMapData:', error);
            throw error;
        }
    }
    /**
     * Get detailed interview information for map info window
     */
    async getInterviewDetail(serverId) {
        try {
            const query = `
        SELECT 
          i.server_id,
          i.interviewer_id,
          i.user_id,
          i.interview_date,
          i.ac_code,
          i.ps_code,
          i.status,
          i.gps,
          i.start_time,
          i.end_time,
          i.status_reason_reject,
          i.server_date,
          i.agency_id,
          ma.ac_name,
          ma.district_name,
          mps.polling_station_name,
          mps.polling_station_no
        FROM \`interview\` i
        LEFT JOIN \`master_ac\` ma ON i.ac_code = ma.ac_code
        LEFT JOIN \`master_polling_station\` mps ON i.ac_code = mps.ac_code AND i.ps_code = mps.polling_station_no
        WHERE i.server_id = ?
      `;
            const results = await (0, analytics_1.executeAnalyticsQuery)(query, [serverId]);
            if (!results || results.length === 0) {
                throw new Error(`Interview with server_id ${serverId} not found`);
            }
            return results[0];
        }
        catch (error) {
            logger_1.logger.error('Error in getInterviewDetail:', error);
            throw error;
        }
    }
    /**
     * Get interview status options for dropdown
     */
    async getStatusOptions() {
        return [
            { value: gps_map_interfaces_1.INTERVIEW_STATUS.UNDER_QC, label: gps_map_interfaces_1.STATUS_LABELS[gps_map_interfaces_1.INTERVIEW_STATUS.UNDER_QC] },
            { value: gps_map_interfaces_1.INTERVIEW_STATUS.QC_COMPLETED, label: gps_map_interfaces_1.STATUS_LABELS[gps_map_interfaces_1.INTERVIEW_STATUS.QC_COMPLETED] },
            { value: gps_map_interfaces_1.INTERVIEW_STATUS.UNDER_REQC, label: gps_map_interfaces_1.STATUS_LABELS[gps_map_interfaces_1.INTERVIEW_STATUS.UNDER_REQC] },
            { value: gps_map_interfaces_1.INTERVIEW_STATUS.REQC_COMPLETED, label: gps_map_interfaces_1.STATUS_LABELS[gps_map_interfaces_1.INTERVIEW_STATUS.REQC_COMPLETED] },
            { value: gps_map_interfaces_1.INTERVIEW_STATUS.VALID, label: gps_map_interfaces_1.STATUS_LABELS[gps_map_interfaces_1.INTERVIEW_STATUS.VALID] },
            { value: gps_map_interfaces_1.INTERVIEW_STATUS.REJECT, label: gps_map_interfaces_1.STATUS_LABELS[gps_map_interfaces_1.INTERVIEW_STATUS.REJECT] },
            { value: gps_map_interfaces_1.INTERVIEW_STATUS.INVALID, label: gps_map_interfaces_1.STATUS_LABELS[gps_map_interfaces_1.INTERVIEW_STATUS.INVALID] }
        ];
    }
    /**
     * Get list of distinct enumerators
     */
    async getEnumeratorList() {
        const query = `
      SELECT DISTINCT user_id 
      FROM \`interview\` 
      WHERE user_id IS NOT NULL AND user_id != 0
      ORDER BY user_id ASC
    `;
        return await (0, analytics_1.executeAnalyticsQuery)(query);
    }
    /**
     * Get interview dates based on selected interviewer/enumerator
     */
    async getInterviewDateList(params) {
        let query = `
      SELECT DISTINCT interview_date 
      FROM \`interview\`
      WHERE interview_date IS NOT NULL
    `;
        const queryParams = [];
        const conditions = [];
        if (params.interviewer_id) {
            conditions.push('interviewer_id = ?');
            queryParams.push(params.interviewer_id);
        }
        if (params.user_id) {
            conditions.push('user_id = ?');
            queryParams.push(params.user_id);
        }
        if (conditions.length > 0) {
            query += ` AND ${conditions.join(' AND ')}`;
        }
        query += ` ORDER BY interview_date DESC`;
        return await (0, analytics_1.executeAnalyticsQuery)(query, queryParams);
    }
    /**
     * Get PS codes based on filters
     */
    async getPsCodesList(params) {
        let query = `
      SELECT DISTINCT ps_code 
      FROM \`interview\`
      WHERE ps_code IS NOT NULL AND ps_code != ''
    `;
        const queryParams = [];
        const conditions = [];
        if (params.interviewer_id) {
            conditions.push('interviewer_id = ?');
            queryParams.push(params.interviewer_id);
        }
        if (params.user_id) {
            conditions.push('user_id = ?');
            queryParams.push(params.user_id);
        }
        if (params.interview_date) {
            conditions.push('interview_date = ?');
            queryParams.push(params.interview_date);
        }
        if (params.device_id) {
            conditions.push('device_id LIKE ?');
            queryParams.push(`%${params.device_id}%`);
        }
        if (conditions.length > 0) {
            query += ` AND ${conditions.join(' AND ')}`;
        }
        query += ` ORDER BY ps_code DESC`;
        return await (0, analytics_1.executeAnalyticsQuery)(query, queryParams);
    }
    /**
     * Get polling station locations for map markers
     */
    async getPollingStationLocations(params) {
        let query = `
      SELECT DISTINCT 
        ac_code,
        polling_station_no as ps_code,
        polling_station_name,
        gps
      FROM \`master_polling_station\`
      WHERE gps IS NOT NULL AND gps != ''
    `;
        const queryParams = [];
        if (params.ac_code) {
            query += ` AND ac_code = ?`;
            queryParams.push(params.ac_code);
        }
        query += ` ORDER BY ac_code, polling_station_no ASC`;
        return await (0, analytics_1.executeAnalyticsQuery)(query, queryParams);
    }
    /**
     * Build count query for pagination
     */
    buildCountQuery(params) {
        let query = `SELECT COUNT(*) as total FROM \`interview\``;
        const conditions = [];
        // Apply the same filters as main query
        if (params.server_id) {
            conditions.push('`server_id` = ?');
        }
        if (params.agency_id) {
            conditions.push('`agency_id` = ?');
        }
        if (params.ac_code) {
            conditions.push('`ac_code` = ?');
        }
        if (params.status !== undefined) {
            conditions.push('`status` = ?');
        }
        if (params.status_reason_reject !== undefined) {
            conditions.push('`status_reason_reject` = ?');
        }
        if (params.interviewer_id) {
            conditions.push('`interviewer_id` = ?');
        }
        if (params.user_id) {
            conditions.push('`user_id` = ?');
        }
        if (params.ps_code) {
            conditions.push('`ps_code` = ?');
        }
        if (params.interview_date) {
            conditions.push('`interview_date` LIKE ?');
        }
        if (conditions.length > 0) {
            query += ` WHERE ${conditions.join(' AND ')}`;
        }
        return query;
    }
}
exports.GpsMapRepository = GpsMapRepository;
