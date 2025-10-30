"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewAudioService = void 0;
const interviewaudio_repository_1 = require("../../repositories/fd/interviewaudio.repository");
/**
 * Interview Audio Service
 * Business logic for the Interview Audio module
 */
class InterviewAudioService {
    repository;
    constructor() {
        this.repository = new interviewaudio_repository_1.InterviewAudioRepository();
    }
    /**
     * Get interview audio records with search and pagination
     */
    async getInterviewAudioRecords(params) {
        try {
            const { records, total } = await this.repository.getInterviewAudioRecords(params);
            const { page = 1, limit = 50 } = params;
            const totalPages = Math.ceil(total / limit);
            // Format records for response - simplified format as requested
            const formattedRecords = records.map(record => ({
                server_id: record.server_id,
                ac_code: record.ac_code,
                ac_name: record.ac_name,
                interview_date: record.interview_date,
                interview_audio: record.interview_audio && record.interview_audio !== 'Not Available' ? record.interview_audio : null,
                audio_url: record.interview_audio && record.interview_audio !== 'Not Available'
                    ? `https://convergentview.co.in/image/showimage?formid=49&instanceid=${record.server_id}&image=${record.interview_audio}`
                    : null
            }));
            // Get filter options (optional - don't fail if this fails)
            let filterOptions = null;
            try {
                filterOptions = await this.repository.getFilterOptions();
            }
            catch (filterError) {
                console.warn('Failed to get filter options:', filterError);
                filterOptions = {
                    ac_codes: [],
                    interview_dates: [],
                    audio_qc_statuses: [
                        { value: 1, label: 'Pending' },
                        { value: 2, label: 'Failed' },
                        { value: 3, label: 'Passed' }
                    ],
                    agencies: []
                };
            }
            return {
                success: true,
                data: formattedRecords,
                pagination: {
                    page,
                    limit,
                    total,
                    total_pages: totalPages
                },
                filters: filterOptions ? {
                    ac_codes: filterOptions.ac_codes,
                    interview_dates: filterOptions.interview_dates
                } : {
                    ac_codes: [],
                    interview_dates: []
                },
                message: 'Interview audio records retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in getInterviewAudioRecords:', error);
            throw new Error('Failed to retrieve interview audio records');
        }
    }
    /**
     * Get interview audio details by submission token
     */
    async getInterviewAudioDetails(submissionToken) {
        try {
            const details = await this.repository.getInterviewAudioDetails(submissionToken);
            if (!details) {
                throw new Error('Interview audio record not found');
            }
            return {
                success: true,
                data: details,
                message: 'Interview audio details retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in getInterviewAudioDetails:', error);
            throw new Error('Failed to retrieve interview audio details');
        }
    }
    /**
     * Get interview audio statistics
     */
    async getInterviewAudioStatistics(params = {}) {
        try {
            const statistics = await this.repository.getInterviewAudioStatistics(params);
            return {
                success: true,
                data: statistics,
                message: 'Interview audio statistics retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in getInterviewAudioStatistics:', error);
            throw new Error('Failed to retrieve interview audio statistics');
        }
    }
    /**
     * Get interview audio filter options
     */
    async getInterviewAudioFilterOptions() {
        try {
            const filterOptions = await this.repository.getFilterOptions();
            return {
                success: true,
                data: filterOptions,
                message: 'Interview audio filter options retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in getInterviewAudioFilterOptions:', error);
            throw new Error('Failed to retrieve interview audio filter options');
        }
    }
    /**
     * Get interview audio summary
     */
    async getInterviewAudioSummary() {
        try {
            const summary = await this.repository.getInterviewAudioSummary();
            return {
                success: true,
                data: summary,
                message: 'Interview audio summary retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in getInterviewAudioSummary:', error);
            throw new Error('Failed to retrieve interview audio summary');
        }
    }
    /**
     * Download audio file
     */
    async downloadAudioFile(submissionToken, audioColumn = 'audio1') {
        try {
            const filePath = await this.repository.getAudioFilePath(submissionToken);
            if (!filePath) {
                throw new Error('Audio file not found');
            }
            return {
                success: true,
                data: {
                    filePath,
                    filename: `${submissionToken}_${audioColumn}.mp3`
                },
                message: 'Audio file path retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in downloadAudioFile:', error);
            throw new Error('Failed to retrieve audio file');
        }
    }
    /**
     * Get filter options
     */
    async getFilterOptions() {
        try {
            const filterOptions = await this.repository.getFilterOptions();
            return {
                success: true,
                data: filterOptions,
                message: 'Interview audio filter options retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in getFilterOptions:', error);
            throw new Error('Failed to retrieve interview audio filter options');
        }
    }
    /**
     * Get audio file path
     */
    async getAudioFilePath(submissionToken, audioColumn = 'audio1') {
        try {
            return await this.repository.getAudioFilePath(submissionToken);
        }
        catch (error) {
            console.error('Error in getAudioFilePath:', error);
            return null;
        }
    }
    /**
     * Generate CSV content
     */
    generateCSVContent(data) {
        if (!data || data.length === 0) {
            return '';
        }
        const headers = Object.keys(data[0]);
        const csvRows = [headers.join(',')];
        for (const row of data) {
            const values = headers.map(header => {
                const value = row[header];
                return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
            });
            csvRows.push(values.join(','));
        }
        return csvRows.join('\n');
    }
    /**
     * Get dashboard data
     */
    async getDashboardData() {
        try {
            const summary = await this.repository.getInterviewAudioSummary();
            const statistics = await this.repository.getInterviewAudioStatistics();
            return {
                success: true,
                data: {
                    summary,
                    statistics
                },
                message: 'Interview audio dashboard data retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in getDashboardData:', error);
            throw new Error('Failed to retrieve interview audio dashboard data');
        }
    }
    /**
     * Get popup data
     */
    async getPopupData(submissionToken) {
        try {
            const details = await this.repository.getInterviewAudioDetails(submissionToken);
            if (!details) {
                throw new Error('Interview audio record not found');
            }
            return {
                success: true,
                data: details,
                message: 'Interview audio popup data retrieved successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in getPopupData:', error);
            throw new Error('Failed to retrieve interview audio popup data');
        }
    }
    /**
     * Export interview audio data
     */
    async exportInterviewAudioData(params) {
        try {
            const { records } = await this.repository.getInterviewAudioRecords(params);
            // Format data for export
            const exportData = records.map(record => ({
                server_id: record.server_id,
                ac_code: record.ac_code,
                ac_name: record.ac_name,
                interview_date: record.interview_date,
                status: record.status,
                audio_qc: record.audio_qc,
                audio_qc_status: record.audio_qc_status,
                interview_audio: record.interview_audio
            }));
            return {
                success: true,
                data: {
                    records: exportData,
                    total_records: exportData.length,
                    export_date: new Date().toISOString()
                },
                message: 'Interview audio data exported successfully',
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            console.error('Error in exportInterviewAudioData:', error);
            throw new Error('Failed to export interview audio data');
        }
    }
}
exports.InterviewAudioService = InterviewAudioService;
