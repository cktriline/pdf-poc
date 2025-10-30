"use strict";
/**
 * PS Covered Interfaces
 * PRIMARY USED IN PMT DASHBOARD - Type definitions for PS Covered functionality
 * Based on comprehensive API documentation from pscoverd.md
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PS_COVERED_QUERY_CONFIGS = exports.REPORT_DAYS_CONFIG = exports.PS_COVERED_TYPES = exports.InterviewStatusEnum = exports.ReportDaysEnum = exports.PSCoveredTypeEnum = void 0;
// PS Covered Types Enum - Based on MD documentation
var PSCoveredTypeEnum;
(function (PSCoveredTypeEnum) {
    PSCoveredTypeEnum["PS_COVERED"] = "pscovered";
    PSCoveredTypeEnum["PS_COVERED_OVER_20"] = "noofpscoveredover20";
    PSCoveredTypeEnum["PS_COVERED_OVER_30"] = "noofpscoveredover30";
    PSCoveredTypeEnum["PS_COVERED_VALID"] = "pscovered_valid";
    PSCoveredTypeEnum["PS_COVERED_OVER_20_VALID"] = "noofpscoveredover20_valid";
    PSCoveredTypeEnum["PS_COVERED_OVER_30_VALID"] = "noofpscoveredover30_valid";
})(PSCoveredTypeEnum || (exports.PSCoveredTypeEnum = PSCoveredTypeEnum = {}));
// Report Days Enum - Based on MD documentation
var ReportDaysEnum;
(function (ReportDaysEnum) {
    ReportDaysEnum["ALL"] = "all";
    ReportDaysEnum["TODAY"] = "today";
    ReportDaysEnum["YESTERDAY"] = "yesterday";
    ReportDaysEnum["DAY_BEFORE_YESTERDAY"] = "dby";
    ReportDaysEnum["LAST_3_DAYS"] = "l3";
    ReportDaysEnum["LAST_7_DAYS"] = "l7";
    ReportDaysEnum["LAST_15_DAYS"] = "l15";
    ReportDaysEnum["CURRENT_MONTH"] = "currentmonth";
    ReportDaysEnum["CUSTOM"] = "custom";
})(ReportDaysEnum || (exports.ReportDaysEnum = ReportDaysEnum = {}));
// Interview Status Codes - Based on MD documentation
var InterviewStatusEnum;
(function (InterviewStatusEnum) {
    InterviewStatusEnum[InterviewStatusEnum["INVALID"] = 0] = "INVALID";
    InterviewStatusEnum[InterviewStatusEnum["COMPLETED_VALID"] = 10] = "COMPLETED_VALID";
    InterviewStatusEnum[InterviewStatusEnum["REJECTED"] = 20] = "REJECTED";
    InterviewStatusEnum[InterviewStatusEnum["GPS_PENDING"] = 30] = "GPS_PENDING";
    InterviewStatusEnum[InterviewStatusEnum["UNDER_QC"] = 40] = "UNDER_QC";
    InterviewStatusEnum[InterviewStatusEnum["GPS_COMPLETED"] = 50] = "GPS_COMPLETED";
    InterviewStatusEnum[InterviewStatusEnum["QC_COMPLETE"] = 60] = "QC_COMPLETE";
    InterviewStatusEnum[InterviewStatusEnum["UNDER_REQC"] = 70] = "UNDER_REQC";
    InterviewStatusEnum[InterviewStatusEnum["REQC_COMPLETE"] = 80] = "REQC_COMPLETE";
})(InterviewStatusEnum || (exports.InterviewStatusEnum = InterviewStatusEnum = {}));
// PS Covered Type Configuration - Based on MD documentation
exports.PS_COVERED_TYPES = [
    {
        value: PSCoveredTypeEnum.PS_COVERED,
        label: 'Basic PS Coverage',
        description: 'Shows all polling stations with interviews'
    },
    {
        value: PSCoveredTypeEnum.PS_COVERED_OVER_20,
        label: 'PS Coverage with 20+ Interviews',
        description: 'Shows polling stations with more than 20 interviews'
    },
    {
        value: PSCoveredTypeEnum.PS_COVERED_OVER_30,
        label: 'PS Coverage with 30+ Interviews',
        description: 'Shows polling stations with more than 30 interviews'
    },
    {
        value: PSCoveredTypeEnum.PS_COVERED_VALID,
        label: 'Valid PS Coverage',
        description: 'Shows polling stations with valid interviews (status=10)'
    },
    {
        value: PSCoveredTypeEnum.PS_COVERED_OVER_20_VALID,
        label: 'Valid PS Coverage with 20+ Interviews',
        description: 'Shows polling stations with more than 20 valid interviews'
    },
    {
        value: PSCoveredTypeEnum.PS_COVERED_OVER_30_VALID,
        label: 'Valid PS Coverage with 30+ Interviews',
        description: 'Shows polling stations with more than 30 valid interviews'
    }
];
// Report Days Configuration - Based on MD documentation
exports.REPORT_DAYS_CONFIG = {
    [ReportDaysEnum.ALL]: {
        label: 'All Time',
        description: 'All interviews from the beginning'
    },
    [ReportDaysEnum.TODAY]: {
        label: 'Today',
        description: 'Interviews from today only'
    },
    [ReportDaysEnum.YESTERDAY]: {
        label: 'Yesterday',
        description: 'Interviews from yesterday only'
    },
    [ReportDaysEnum.DAY_BEFORE_YESTERDAY]: {
        label: 'Day Before Yesterday',
        description: 'Interviews from day before yesterday only'
    },
    [ReportDaysEnum.LAST_3_DAYS]: {
        label: 'Last 3 Days',
        description: 'Interviews from the last 3 days'
    },
    [ReportDaysEnum.LAST_7_DAYS]: {
        label: 'Last 7 Days',
        description: 'Interviews from the last 7 days'
    },
    [ReportDaysEnum.LAST_15_DAYS]: {
        label: 'Last 15 Days',
        description: 'Interviews from the last 15 days'
    },
    [ReportDaysEnum.CURRENT_MONTH]: {
        label: 'Current Month',
        description: 'Interviews from the current month'
    },
    [ReportDaysEnum.CUSTOM]: {
        label: 'Custom Range',
        description: 'Interviews from custom date range'
    }
};
// PS Covered Query Configurations - Based on MD documentation
exports.PS_COVERED_QUERY_CONFIGS = {
    [PSCoveredTypeEnum.PS_COVERED]: {
        ps_covered_type: PSCoveredTypeEnum.PS_COVERED,
        base_query: `SELECT DISTINCT CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`), \`ps_code\``,
        group_by_clause: `GROUP BY \`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\``
    },
    [PSCoveredTypeEnum.PS_COVERED_OVER_20]: {
        ps_covered_type: PSCoveredTypeEnum.PS_COVERED_OVER_20,
        base_query: `SELECT DISTINCT CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`), \`ps_code\``,
        group_by_clause: `GROUP BY \`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\``,
        having_clause: `HAVING COUNT(CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`)) > 20`
    },
    [PSCoveredTypeEnum.PS_COVERED_OVER_30]: {
        ps_covered_type: PSCoveredTypeEnum.PS_COVERED_OVER_30,
        base_query: `SELECT DISTINCT CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`), \`ps_code\``,
        group_by_clause: `GROUP BY \`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\``,
        having_clause: `HAVING COUNT(CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`)) > 30`
    },
    [PSCoveredTypeEnum.PS_COVERED_VALID]: {
        ps_covered_type: PSCoveredTypeEnum.PS_COVERED_VALID,
        base_query: `SELECT DISTINCT CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`), \`ps_code\``,
        group_by_clause: `GROUP BY \`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\``,
        status_filter: `status = '10'`
    },
    [PSCoveredTypeEnum.PS_COVERED_OVER_20_VALID]: {
        ps_covered_type: PSCoveredTypeEnum.PS_COVERED_OVER_20_VALID,
        base_query: `SELECT DISTINCT CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`), \`ps_code\``,
        group_by_clause: `GROUP BY \`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\``,
        having_clause: `HAVING COUNT(CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`)) > 20`,
        status_filter: `status = '10'`
    },
    [PSCoveredTypeEnum.PS_COVERED_OVER_30_VALID]: {
        ps_covered_type: PSCoveredTypeEnum.PS_COVERED_OVER_30_VALID,
        base_query: `SELECT DISTINCT CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`), \`ps_code\``,
        group_by_clause: `GROUP BY \`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\``,
        having_clause: `HAVING COUNT(CONCAT(\`district_code\`,\`ac_code\`,\`pc_code\`,\`ps_code\`)) > 30`,
        status_filter: `status = '10'`
    }
};
