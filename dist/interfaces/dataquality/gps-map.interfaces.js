"use strict";
/**
 * GPS Map API Interfaces
 * Provides interfaces for GPS mapping functionality and interview visualization
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MARKER_COLORS = exports.STATUS_LABELS = exports.INTERVIEW_STATUS = void 0;
// Interview status constants matching the PHP implementation
exports.INTERVIEW_STATUS = {
    DUMMY: -1,
    INVALID: 0,
    VALID: 10,
    REJECT: 20,
    RECEIVED: 30,
    UNDER_QC: 40,
    GPS_PASS: 50,
    QC_COMPLETED: 60,
    UNDER_REQC: 70,
    REQC_COMPLETED: 80,
    REMOVE_FROM_QC: 90
};
// Status labels for human-readable display
exports.STATUS_LABELS = {
    [exports.INTERVIEW_STATUS.DUMMY]: 'Dummy',
    [exports.INTERVIEW_STATUS.INVALID]: 'Terminated',
    [exports.INTERVIEW_STATUS.VALID]: 'Valid',
    [exports.INTERVIEW_STATUS.REJECT]: 'Rejected',
    [exports.INTERVIEW_STATUS.RECEIVED]: 'GPS Check Pending',
    [exports.INTERVIEW_STATUS.UNDER_QC]: 'Under QC',
    [exports.INTERVIEW_STATUS.GPS_PASS]: 'GPS Check Passed',
    [exports.INTERVIEW_STATUS.QC_COMPLETED]: 'QC Completed',
    [exports.INTERVIEW_STATUS.UNDER_REQC]: 'Under RE-QC',
    [exports.INTERVIEW_STATUS.REQC_COMPLETED]: 'RE-QC Completed',
    [exports.INTERVIEW_STATUS.REMOVE_FROM_QC]: 'Remove From QC'
};
// Marker colors for map display
exports.MARKER_COLORS = {
    GREEN: 'green',
    RED: 'red',
    YELLOW: 'yellow',
    ORANGE: 'orange',
    BLUE: 'blue',
    PINK: 'pink'
};
