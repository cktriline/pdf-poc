"use strict";
/**
 * Interview Detail Service
 * PRIMARY USED IN PMT DASHBOARD - Interview Detail business logic
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewDetailService = void 0;
class InterviewDetailService {
    interviewDetailRepository;
    constructor(interviewDetailRepository) {
        this.interviewDetailRepository = interviewDetailRepository;
    }
    async getInterviewList(searchParams) {
        return await this.interviewDetailRepository.getInterviewList(searchParams);
    }
    async getInterviewById(server_id, agency_id) {
        return await this.interviewDetailRepository.getInterviewById(server_id, agency_id);
    }
    async getInterviewFilters(agency_id, ac_code) {
        return await this.interviewDetailRepository.getInterviewFilters(agency_id, ac_code);
    }
    async getInterviewAudioFiles(server_id) {
        return await this.interviewDetailRepository.getInterviewAudioFiles(server_id);
    }
    async getInterviewGPSData(server_id) {
        return await this.interviewDetailRepository.getInterviewGPSData(server_id);
    }
    // Helper method to format interview data with computed properties
    formatInterviewData(interview) {
        return {
            ...interview,
            // Add computed properties here if needed
            // audiolabel: this.getAudioLabel(interview.audio_qc_status),
            // audio1status: this.getAudio1Status(interview.audio1_status),
            // outcomelabel: this.getOutcomeLabel(interview.outcome_status),
            // statusvalue: this.getStatusValue(interview.status)
        };
    }
    // Helper method to get audio label
    getAudioLabel(audioQcStatus) {
        switch (audioQcStatus) {
            case 1: return 'Pass';
            case 2: return 'Fail';
            case 3: return 'Pending';
            case 4: return 'NA';
            default: return 'Unknown';
        }
    }
    // Helper method to get audio1 status
    getAudio1Status(audio1Status) {
        if (!audio1Status)
            return 'N/A';
        const statusMap = {
            1: 'Survey Conversation can be heard',
            2: 'Complete Blank Audios',
            3: 'Irrelevant Audios',
            4: 'Only the Interviewer voice can be heard',
            5: 'Interviewer acting as respondent',
            6: 'Only Background voice',
            7: 'Inconclusive',
            8: 'Pre Recorded Audios'
        };
        return statusMap[audio1Status] || 'Unknown';
    }
    // Helper method to get outcome label
    getOutcomeLabel(outcomeStatus) {
        switch (outcomeStatus) {
            case 1: return 'Valid';
            case 2: return 'Rejected';
            case 3: return 'Under Review';
            default: return 'Unknown';
        }
    }
    // Helper method to get status value
    getStatusValue(status) {
        const statusMap = {
            10: 'Valid',
            20: 'Rejected',
            25: 'Rejected by QC',
            30: 'GPS Pending',
            40: 'Under QC',
            50: 'QC Passed',
            60: 'QC Failed',
            70: 'Re-QC',
            80: 'Final QC'
        };
        return statusMap[status] || 'Unknown';
    }
    // Helper method to get gender label
    getGenderLabel(gender) {
        switch (gender) {
            case 1: return 'Male';
            case 2: return 'Female';
            case 3: return 'Other';
            default: return 'Unknown';
        }
    }
}
exports.InterviewDetailService = InterviewDetailService;
