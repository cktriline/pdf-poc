"use strict";
/**
 * Master AC Index Interfaces - Simplified Version
 * Only 6 fields as requested: ac_code, ac_name, agency_id, agency_name, total_interview, valid_interview
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.VALID_INTERVIEW_STATUSES = exports.INTERVIEW_STATUS = void 0;
// Interview Status Constants (matching PHP system)
exports.INTERVIEW_STATUS = {
    VALID: 10, // Valid Interview
    RECEIVED: 30, // Just Received (GPS Check Pending)
    UNDER_QC: 40, // Under QC (Tele/Audio)
    GPS_PASS: 50, // GPS Passed (Tele/Audio Pending)
    QC_COMPLETED: 60, // QC Completed
    UNDER_REQC: 70, // Under Re-QC
    REQC_COMPLETED: 80 // Re-QC Completed
};
// Valid interview status codes (matching PHP getSampleachived logic)
exports.VALID_INTERVIEW_STATUSES = [10, 30, 40, 50, 60, 70, 80];
