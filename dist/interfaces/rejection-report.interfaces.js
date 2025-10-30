"use strict";
/**
 * Rejection Report Interfaces
 * Based on rejection_report_api.md specifications
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.REPORT_DAYS = exports.REPORT_LEVELS = exports.QUALITY_REPORT_STATUS = exports.AUDIO_QC_RECHECKING_OPTIONS = exports.AUDIO_QC_OPTIONS = exports.REJECTION_REASONS = exports.REJECTION_STATUS = void 0;
// Status constants
exports.REJECTION_STATUS = {
    REJECT: 20
};
// Rejection reason constants
exports.REJECTION_REASONS = {
    // System Rejection Reasons
    MIN_TIME: 21, // Short Interview
    REPEAT_MOBILE: 22, // Duplicate Mobile
    LESS_GAP: 23, // Less Gap
    NO_AUDIO_NO_PHONE: 24, // No Audio
    AUDIO: 25, // Audio QC Fail
    GPS: 26, // GPS Out of Range
    GPS_BULK: 27, // GPS Bulk Rejection
    AUDIO_INCONCLUSIVE: 36, // Audio Inconclusive
    LESS_RTA: 39, // RTA Rejection
    OUT_OF_RANGE_POLING_STATION: 50, // PS Out of Range
    // Tele QC Rejection Reasons
    QC_WRONG_NUMBER: 31, // Wrong Number
    QC_WRONG_NAME: 32, // Wrong Name
    QC_NO_INTERVIEW: 33, // No Interview
    QC_REFUSED: 34, // Refused
    QC_NOT_ASKED: 35, // Not Asked
    QC_OTHER_62: 62, // Other QC reason
    QC_OTHER_63: 63 // Other QC reason
};
// Audio QC Options
exports.AUDIO_QC_OPTIONS = {
    1: "Survey Conversation can be heard",
    2: "Complete Blank Audios",
    3: "Irrelevant Audios",
    4: "Only the Interviewer voice can be heard",
    5: "Interviewer acting as respondent",
    6: "Only Background voice",
    7: "Inconclusive",
    8: "Pre Recorded Audios",
};
// Audio QC Rechecking Options
exports.AUDIO_QC_RECHECKING_OPTIONS = {
    1: 'Survey conversation can be heard',
    2: 'Complete Audio blank',
    3: 'Irrelevant conversation',
    4: 'Gender Mismatch',
};
// Quality report status options
exports.QUALITY_REPORT_STATUS = {
    'autorejectstatus': 'System Fail',
    'shortinterviewstatus': 'System Fail : Short Interview',
    'duplicatemobilenumberstatus': 'System Fail: Duplicate Mobile Number',
    'noaudionomobilestatus': 'System Fail: No Audio',
    'gpsrejectedstatus': 'GPS Check Fail',
    'autorejectedstatus': 'Audio QC Fail',
    'rtastatus': 'N+W+RTA Rejected (Manually)',
    'reautorejectedstatus': 'Audio Re-QC Fail',
    'qcrejectstatus': 'Tele QC Fail'
};
// Report level options
exports.REPORT_LEVELS = {
    '0': 'All',
    'ac': 'Ac Level',
    'interviewer': 'Interviewer Level',
    'polingstation': 'Poling Station Level'
};
// Date range options
exports.REPORT_DAYS = {
    'all': 'All',
    'today': 'Today',
    'yesterday': 'Yesterday',
    'dby': 'Day Before Yesterday',
    'l3': 'Last 3 Days',
    'l7': 'Last 7 Days',
    'l15': 'Last 15 Days',
    'currentmonth': 'Current Month',
    'custom': 'Custom Date'
};
