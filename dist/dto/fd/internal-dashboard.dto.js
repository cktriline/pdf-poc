"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchQueryDto = exports.FilterOptionsDto = exports.ExportFormatDto = exports.InternalDashboardResponseDto = exports.DashboardSummaryDto = exports.DataQualityMetricsDto = exports.ACProgressStatusDto = exports.ColorCodingRuleDto = exports.InternalDashboardStatisticsDto = exports.InternalDashboardTotalsDto = exports.InternalDashboardRecordDto = exports.ACDetailsQueryDto = exports.InternalDashboardStatisticsQueryDto = exports.InternalDashboardQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * Internal Dashboard Query DTO
 * Validation for internal dashboard query parameters
 */
class InternalDashboardQueryDto {
    ac_code;
    ac_name;
    district_code;
    district_name;
    pc_code;
    pc_name;
    agency_id;
    date_from;
    date_to;
    limit = 1000;
    page = 1;
}
exports.InternalDashboardQueryDto = InternalDashboardQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], InternalDashboardQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InternalDashboardQueryDto.prototype, "ac_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], InternalDashboardQueryDto.prototype, "district_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InternalDashboardQueryDto.prototype, "district_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], InternalDashboardQueryDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InternalDashboardQueryDto.prototype, "pc_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], InternalDashboardQueryDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], InternalDashboardQueryDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], InternalDashboardQueryDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], InternalDashboardQueryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], InternalDashboardQueryDto.prototype, "page", void 0);
/**
 * Internal Dashboard Statistics Query DTO
 * Validation for statistics query parameters
 */
class InternalDashboardStatisticsQueryDto {
    date_from;
    date_to;
    agency_id;
}
exports.InternalDashboardStatisticsQueryDto = InternalDashboardStatisticsQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], InternalDashboardStatisticsQueryDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], InternalDashboardStatisticsQueryDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], InternalDashboardStatisticsQueryDto.prototype, "agency_id", void 0);
/**
 * AC Details Query DTO
 * Validation for AC details query parameters
 */
class ACDetailsQueryDto {
    ac_code;
    date_from;
    date_to;
}
exports.ACDetailsQueryDto = ACDetailsQueryDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], ACDetailsQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ACDetailsQueryDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ACDetailsQueryDto.prototype, "date_to", void 0);
/**
 * Internal Dashboard Record Response DTO
 * Response structure for individual dashboard records
 */
class InternalDashboardRecordDto {
    ac_code;
    ac_name;
    target_sample;
    valid_client;
    valid_pmt;
    difference;
    color_code;
    completion_percentage;
    status;
}
exports.InternalDashboardRecordDto = InternalDashboardRecordDto;
/**
 * Internal Dashboard Totals Response DTO
 * Response structure for dashboard totals
 */
class InternalDashboardTotalsDto {
    total_target_sample;
    valid_client;
    valid_pmt;
    total_difference;
    completion_percentage;
    data_sync_status;
}
exports.InternalDashboardTotalsDto = InternalDashboardTotalsDto;
/**
 * Internal Dashboard Statistics Response DTO
 * Response structure for dashboard statistics
 */
class InternalDashboardStatisticsDto {
    total_client_data;
    total_pmt_data;
    formatted_client_data;
    formatted_pmt_data;
    total_acs;
    completed_acs;
    in_progress_acs;
    yet_to_begin_acs;
    completion_percentage;
    data_sync_accuracy;
}
exports.InternalDashboardStatisticsDto = InternalDashboardStatisticsDto;
/**
 * Color Coding Rule DTO
 * Response structure for color coding rules
 */
class ColorCodingRuleDto {
    condition;
    color;
    description;
    min_value;
    max_value;
}
exports.ColorCodingRuleDto = ColorCodingRuleDto;
/**
 * AC Progress Status DTO
 * Response structure for AC progress status
 */
class ACProgressStatusDto {
    ac_code;
    ac_name;
    status;
    completion_percentage;
    target_sample;
    achieved_sample;
    remaining_sample;
    last_interview_date;
    color_code;
}
exports.ACProgressStatusDto = ACProgressStatusDto;
/**
 * Data Quality Metrics DTO
 * Response structure for data quality metrics
 */
class DataQualityMetricsDto {
    total_records;
    valid_records;
    invalid_records;
    quality_percentage;
    sync_accuracy;
    data_consistency_score;
    last_validation_date;
}
exports.DataQualityMetricsDto = DataQualityMetricsDto;
/**
 * Dashboard Summary DTO
 * Response structure for dashboard summary
 */
class DashboardSummaryDto {
    total_target_sample;
    total_valid_client;
    total_valid_pmt;
    total_difference;
    completion_percentage;
    data_sync_status;
    last_updated;
    quality_metrics;
}
exports.DashboardSummaryDto = DashboardSummaryDto;
/**
 * Internal Dashboard Response DTO
 * Complete response structure for internal dashboard API
 */
class InternalDashboardResponseDto {
    success;
    data;
    totals;
    statistics;
    summary;
    message;
    timestamp;
    requestId;
    pagination;
}
exports.InternalDashboardResponseDto = InternalDashboardResponseDto;
/**
 * Export Format DTO
 * Validation for export format parameters
 */
class ExportFormatDto {
    format = 'csv';
    filename;
    date_from;
    date_to;
}
exports.ExportFormatDto = ExportFormatDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['csv', 'excel', 'pdf']),
    __metadata("design:type", String)
], ExportFormatDto.prototype, "format", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExportFormatDto.prototype, "filename", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ExportFormatDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ExportFormatDto.prototype, "date_to", void 0);
/**
 * Filter Options DTO
 * Response structure for available filter options
 */
class FilterOptionsDto {
    ac_codes;
    districts;
    pc_codes;
    agencies;
    date_range;
}
exports.FilterOptionsDto = FilterOptionsDto;
/**
 * Search Query DTO
 * Validation for search query parameters
 */
class SearchQueryDto {
    search;
    limit = 20;
    page = 1;
    sort_by = 'ac_code';
    sort_order = 'asc';
}
exports.SearchQueryDto = SearchQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchQueryDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], SearchQueryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], SearchQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchQueryDto.prototype, "sort_by", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['asc', 'desc']),
    __metadata("design:type", String)
], SearchQueryDto.prototype, "sort_order", void 0);
