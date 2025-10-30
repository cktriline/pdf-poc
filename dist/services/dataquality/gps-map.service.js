"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GpsMapService = void 0;
const gps_map_repository_1 = require("../../repositories/dataquality/gps-map.repository");
const gps_map_interfaces_1 = require("../../interfaces/dataquality/gps-map.interfaces");
const logger_1 = require("../../utils/logger");
/**
 * GPS Map Service
 * Business logic for GPS mapping functionality
 */
class GpsMapService {
    repository;
    constructor() {
        this.repository = new gps_map_repository_1.GpsMapRepository();
    }
    /**
     * Get GPS map data with interview markers
     */
    async getGpsMapData(params) {
        try {
            const { data: interviews, total_count, limit, offset } = await this.repository.getGpsMapData(params);
            // Transform interview records to GPS map format
            const transformedInterviews = interviews.map(interview => {
                return {
                    server_id: interview.server_id,
                    gps: interview.gps,
                    status: interview.status,
                    app_instance_id: interview.app_instance_id,
                    start_time: interview.start_time,
                    status_label: this.getStatusLabel(interview.status),
                    marker_color: this.getMarkerColor(interview.status, 1),
                    sample_type: 1 // 1: Sample, 2: Booster
                };
            });
            return {
                interviews: transformedInterviews,
                total_count,
                limit,
                offset,
                has_more: (offset + limit) < total_count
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
            const interviewRecord = await this.repository.getInterviewDetail(serverId);
            // Transform to interview detail format
            const interviewDetail = {
                server_id: interviewRecord.server_id,
                interviewer_id: interviewRecord.interviewer_id,
                user_id: interviewRecord.user_id,
                interview_date: interviewRecord.interview_date,
                ac_code: interviewRecord.ac_code,
                ac_name: interviewRecord.ac_name || 'Unknown AC',
                district_name: interviewRecord.district_name || 'Unknown District',
                ps_code: interviewRecord.ps_code,
                polling_station_name: interviewRecord.polling_station_name || 'Unknown PS',
                status: interviewRecord.status,
                status_value: this.getStatusLabel(interviewRecord.status),
                gps: interviewRecord.gps,
                google_maps_url: this.buildGoogleMapsUrl(interviewRecord.gps),
                start_time: interviewRecord.start_time,
                end_time: interviewRecord.end_time,
            };
            return {
                interview: interviewDetail
            };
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
        try {
            return await this.repository.getStatusOptions();
        }
        catch (error) {
            logger_1.logger.error('Error in getStatusOptions:', error);
            throw error;
        }
    }
    /**
     * Get list of distinct enumerators
     */
    async getEnumeratorList() {
        try {
            return await this.repository.getEnumeratorList();
        }
        catch (error) {
            logger_1.logger.error('Error in getEnumeratorList:', error);
            throw error;
        }
    }
    /**
     * Get interview dates based on selected interviewer/enumerator
     */
    async getInterviewDateList(params) {
        try {
            return await this.repository.getInterviewDateList(params);
        }
        catch (error) {
            logger_1.logger.error('Error in getInterviewDateList:', error);
            throw error;
        }
    }
    /**
     * Get PS codes based on filters
     */
    async getPsCodesList(params) {
        try {
            return await this.repository.getPsCodesList(params);
        }
        catch (error) {
            logger_1.logger.error('Error in getPsCodesList:', error);
            throw error;
        }
    }
    /**
     * Get polling station locations for map markers
     */
    async getPollingStationLocations(params) {
        try {
            return await this.repository.getPollingStationLocations(params);
        }
        catch (error) {
            logger_1.logger.error('Error in getPollingStationLocations:', error);
            throw error;
        }
    }
    /**
     * Get human-readable status label
     */
    getStatusLabel(status) {
        return gps_map_interfaces_1.STATUS_LABELS[status] || 'Unknown';
    }
    /**
     * Get marker color based on status and sample type
     * Implements the same logic as PHP JavaScript marker color determination
     */
    getMarkerColor(status, overAchievement) {
        if (status === gps_map_interfaces_1.INTERVIEW_STATUS.RECEIVED) {
            // GPS Check Pending - Orange/Yellow based on sample type
            return overAchievement === 1 ? gps_map_interfaces_1.MARKER_COLORS.YELLOW : gps_map_interfaces_1.MARKER_COLORS.ORANGE;
        }
        else if (status === gps_map_interfaces_1.INTERVIEW_STATUS.VALID ||
            status === gps_map_interfaces_1.INTERVIEW_STATUS.UNDER_QC ||
            status === gps_map_interfaces_1.INTERVIEW_STATUS.GPS_PASS ||
            status === gps_map_interfaces_1.INTERVIEW_STATUS.QC_COMPLETED) {
            // Valid/QC Pending - Green
            return gps_map_interfaces_1.MARKER_COLORS.GREEN;
        }
        else if (status === gps_map_interfaces_1.INTERVIEW_STATUS.REJECT ||
            status === 11 ||
            status === 12) {
            // Rejected - Red
            return gps_map_interfaces_1.MARKER_COLORS.RED;
        }
        else {
            // Invalid/Other - Blue
            return gps_map_interfaces_1.MARKER_COLORS.BLUE;
        }
    }
    /**
     * Build Google Maps URL for GPS coordinates
     */
    buildGoogleMapsUrl(gps) {
        if (!gps || gps.trim() === '') {
            return '';
        }
        // GPS format is "lat,lng"
        return `http://maps.google.com/?q=${gps}&z=10`;
    }
    /**
     * Validate GPS coordinates format
     */
    validateGpsFormat(gps) {
        if (!gps || gps.trim() === '') {
            return false;
        }
        const parts = gps.split(',');
        if (parts.length !== 2) {
            return false;
        }
        const lat = parseFloat(parts[0]);
        const lng = parseFloat(parts[1]);
        return !isNaN(lat) && !isNaN(lng) &&
            lat >= -90 && lat <= 90 &&
            lng >= -180 && lng <= 180;
    }
    /**
     * Filter interviews with valid GPS coordinates
     */
    filterValidGpsInterviews(interviews) {
        return interviews.filter(interview => this.validateGpsFormat(interview.gps));
    }
    /**
     * Get map legend data
     */
    getMapLegend(interviews) {
        const legend = [
            {
                color: gps_map_interfaces_1.MARKER_COLORS.GREEN,
                label: 'Valid/QC Pending',
                description: 'Valid interviews or under QC process',
                count: 0
            },
            {
                color: gps_map_interfaces_1.MARKER_COLORS.YELLOW,
                label: 'GPS Check Pending (Sample)',
                description: 'Sample interviews pending GPS verification',
                count: 0
            },
            {
                color: gps_map_interfaces_1.MARKER_COLORS.ORANGE,
                label: 'GPS Check Pending (Booster)',
                description: 'Booster interviews pending GPS verification',
                count: 0
            },
            {
                color: gps_map_interfaces_1.MARKER_COLORS.RED,
                label: 'Rejected',
                description: 'Rejected interviews',
                count: 0
            },
            {
                color: gps_map_interfaces_1.MARKER_COLORS.BLUE,
                label: 'Invalid/Other',
                description: 'Invalid or other status interviews',
                count: 0
            }
        ];
        // Count interviews by marker color
        interviews.forEach(interview => {
            const legendItem = legend.find(item => item.color === interview.marker_color);
            if (legendItem) {
                legendItem.count++;
            }
        });
        return legend;
    }
    /**
     * Get map statistics
     */
    getMapStatistics(interviews) {
        const statistics = {
            total_interviews: interviews.length,
            valid_gps_count: interviews.filter(i => this.validateGpsFormat(i.gps)).length,
            status_breakdown: {},
            sample_type_breakdown: {
                sample: 0,
                booster: 0
            }
        };
        // Count by status
        interviews.forEach(interview => {
            const statusLabel = interview.status_label;
            statistics.status_breakdown[statusLabel] = (statistics.status_breakdown[statusLabel] || 0) + 1;
            // Count by sample type
            if (interview.sample_type === 1) {
                statistics.sample_type_breakdown.sample++;
            }
            else if (interview.sample_type === 2) {
                statistics.sample_type_breakdown.booster++;
            }
        });
        return statistics;
    }
}
exports.GpsMapService = GpsMapService;
