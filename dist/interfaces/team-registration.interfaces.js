"use strict";
/**
 * Team Registration Interfaces
 *
 * This file defines TypeScript interfaces for the Team Registration API
 * which provides agency-wise team registration summary with interview statistics.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.UNDER_QC_INTERVIEW_STATUSES = exports.REJECTED_INTERVIEW_STATUSES = exports.VALID_INTERVIEW_STATUSES = exports.INTERVIEW_STATUS = void 0;
// Interview Status Constants (from PHP documentation)
exports.INTERVIEW_STATUS = {
    INVALID: 0, // Invalid Interview
    VALID: 10, // Valid Interview
    REJECT: 20, // Rejected Interview
    RECEIVED: 30, // Just Received (GPS Check Pending)
    UNDERQC: 40, // Under QC
    GPS_PASS: 50, // GPS Passed
    QC_COMPLETED: 60, // QC Completed
    UNDERREQC: 70, // Under Re-QC
    REQC_COMPLETED: 80 // Re-QC Completed
};
// Valid interview status codes (matching PHP logic)
exports.VALID_INTERVIEW_STATUSES = [10];
// Rejected interview status codes (matching PHP logic)
exports.REJECTED_INTERVIEW_STATUSES = [20, 0];
// Under QC interview status codes (matching PHP logic)
exports.UNDER_QC_INTERVIEW_STATUSES = [40, 30, 50, 60, 70, 80];
