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
exports.RejectionReportExportDto = exports.RejectionReportQueryDto = void 0;
require("reflect-metadata");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for Rejection Report query parameters
 * Based on rejection_report_api.md specifications
 */
class RejectionReportQueryDto {
    /**
     * Report period for data filtering
     */
    report_days;
    /**
     * Start date for custom range (YYYY-MM-DD format)
     */
    custom_date;
    /**
     * End date for custom range (YYYY-MM-DD format)
     */
    custom_date_end;
    /**
     * Report level filtering
     */
    report_level;
    /**
     * Assembly Constituency code
     */
    ac_code;
    /**
     * Interviewer ID
     */
    interviewer_id;
    /**
     * Quality report status filter
     */
    qualityreportstatus;
    /**
     * Server ID for specific interview search
     */
    server_id;
    /**
     * Mobile number search
     */
    mobile_no;
    /**
     * Page number for pagination (1-based)
     */
    page;
    /**
     * Number of records per page
     */
    per_page;
}
exports.RejectionReportQueryDto = RejectionReportQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Report days must be a string' }),
    (0, class_validator_1.IsIn)(['all', 'today', 'yesterday', 'dby', 'l3', 'l7', 'l15', 'currentmonth', 'custom'], {
        message: 'Report days must be one of: all, today, yesterday, dby, l3, l7, l15, currentmonth, custom'
    }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], RejectionReportQueryDto.prototype, "report_days", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Custom date must be a string' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], RejectionReportQueryDto.prototype, "custom_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Custom date end must be a string' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], RejectionReportQueryDto.prototype, "custom_date_end", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Report level must be a string' }),
    (0, class_validator_1.IsIn)(['0', 'ac', 'interviewer', 'polingstation'], {
        message: 'Report level must be one of: 0, ac, interviewer, polingstation'
    }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], RejectionReportQueryDto.prototype, "report_level", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be at least 1' }),
    __metadata("design:type", Number)
], RejectionReportQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Interviewer ID must be a string' }),
    (0, class_validator_1.Length)(1, 50, { message: 'Interviewer ID must be between 1 and 50 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], RejectionReportQueryDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Quality report status must be a string' }),
    (0, class_validator_1.IsIn)([
        'autorejectstatus', 'shortinterviewstatus', 'duplicatemobilenumberstatus',
        'noaudionomobilestatus', 'gpsrejectedstatus', 'autorejectedstatus',
        'rtastatus', 'reautorejectedstatus', 'qcrejectstatus'
    ], {
        message: 'Quality report status must be a valid rejection type'
    }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], RejectionReportQueryDto.prototype, "qualityreportstatus", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Server ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Server ID must be at least 1' }),
    __metadata("design:type", Number)
], RejectionReportQueryDto.prototype, "server_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    (0, class_validator_1.Length)(10, 15, { message: 'Mobile number must be between 10 and 15 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], RejectionReportQueryDto.prototype, "mobile_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Page must be at least 1' }),
    __metadata("design:type", Number)
], RejectionReportQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Per page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Per page must be at least 1' }),
    (0, class_validator_1.Max)(1000, { message: 'Per page cannot exceed 1000' }),
    __metadata("design:type", Number)
], RejectionReportQueryDto.prototype, "per_page", void 0);
/**
 * DTO for Rejection Report export parameters
 */
class RejectionReportExportDto extends RejectionReportQueryDto {
    /**
     * Export format
     */
    format;
}
exports.RejectionReportExportDto = RejectionReportExportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Format must be a string' }),
    (0, class_validator_1.IsIn)(['csv', 'excel'], { message: 'Format must be csv or excel' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], RejectionReportExportDto.prototype, "format", void 0);
// Export the main DTO as default
exports.default = RejectionReportQueryDto;
