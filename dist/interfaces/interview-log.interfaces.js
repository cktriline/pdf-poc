"use strict";
/**
 * Interview Log Interfaces
 * Based on interview_log_api.md specifications
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AUDIO_QC_OPTIONS = exports.QC_STATUS = exports.INTERVIEW_STATUS = void 0;
// Status constants
exports.INTERVIEW_STATUS = {
    INVALID: 0, // Terminated
    VALID: 10, // Valid
    REJECT: 20, // Rejected
    RECEIVED: 30, // GPS Check Pending
    UNDER_QC: 40, // Under QC
    GPS_PASS: 50, // GPS Check Passed
    QC_COMPLETED: 60, // QC Completed
    UNDER_REQC: 70, // Under Re-QC
    REQC_COMPLETED: 80, // Re-QC Completed
    REMOVE_FROM_QC: 90 // Remove From QC
};
exports.QC_STATUS = {
    NOT_REQUIRED: 0, // NA
    PASS: 1, // Pass
    FAIL: 2, // Fail
    PENDING: 3 // Pending
};
exports.AUDIO_QC_OPTIONS = {
    1: "Survey Conversation can be heard",
    2: "Complete Blank Audios",
    3: "Irrelevant Audios",
    4: "Only the Interviewer voice can be heard",
    5: "Interviewer acting as respondent",
    6: "Only Background voice",
    7: "Inconclusive",
    8: "Pre Recorded Audios"
};
