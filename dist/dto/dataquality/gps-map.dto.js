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
exports.GpsMapSearchDto = exports.InterviewDetailDto = exports.GpsMapQueryDto = void 0;
require("reflect-metadata");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * GPS Map API DTOs
 * Data Transfer Objects with validation for GPS mapping functionality
 */
class GpsMapQueryDto {
    /**
     * Interview date filter (YYYY-MM-DD format)
     */
    interview_date;
    /**
     * Assembly Constituency code filter
     */
    ac_code;
    /**
     * Polling Station code filter
     */
    ps_code;
    /**
     * Enumerator ID filter
     */
    user_id;
    /**
     * Interviewer ID filter
     */
    interviewer_id;
    /**
     * Interview status filter
     * 0: Terminated, 10: Valid, 20: Rejected, 40: Under QC, 60: QC Completed, 70: Under Re-QC, 80: Re-QC Completed
     */
    status;
    /**
     * Status reason reject filter
     * 21: Short Interview, 22: Duplicate Mobile, 25: Audio Rejected, 26: GPS Rejected, 27: GPS Bulk Rejected, 32: Tele Rejected (Wrong Name), 33: Tele Rejected (No Interview), 39: N+W+RTA, 61: Tele Rejected (NNW)
     */
    status_reason_reject;
    /**
     * Server ID filter (specific interview)
     */
    server_id;
    /**
     * Agency ID (automatically set by middleware)
     */
    agency_id;
}
exports.GpsMapQueryDto = GpsMapQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Interview date must be in YYYY-MM-DD format' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], GpsMapQueryDto.prototype, "interview_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be at least 1' }),
    __metadata("design:type", Number)
], GpsMapQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'PS code must be a string' }),
    (0, class_validator_1.Length)(1, 50, { message: 'PS code must be between 1 and 50 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], GpsMapQueryDto.prototype, "ps_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'User ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'User ID must be at least 1' }),
    __metadata("design:type", Number)
], GpsMapQueryDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Interviewer ID must be a string' }),
    (0, class_validator_1.Length)(1, 50, { message: 'Interviewer ID must be between 1 and 50 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], GpsMapQueryDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Status must be an integer' }),
    (0, class_validator_1.IsIn)([0, 10, 20, 40, 60, 70, 80], { message: 'Status must be one of: 0 (Terminated), 10 (Valid), 20 (Rejected), 40 (Under QC), 60 (QC Completed), 70 (Under Re-QC), 80 (Re-QC Completed)' }),
    __metadata("design:type", Number)
], GpsMapQueryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Status reason reject must be an integer' }),
    (0, class_validator_1.IsIn)([21, 22, 25, 26, 27, 32, 33, 39, 61], { message: 'Status reason reject must be one of: 21 (Short Interview), 22 (Duplicate Mobile), 25 (Audio Rejected), 26 (GPS Rejected), 27 (GPS Bulk Rejected), 32 (Tele Rejected - Wrong Name), 33 (Tele Rejected - No Interview), 39 (N+W+RTA), 61 (Tele Rejected - NNW)' }),
    __metadata("design:type", Number)
], GpsMapQueryDto.prototype, "status_reason_reject", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Server ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Server ID must be at least 1' }),
    __metadata("design:type", Number)
], GpsMapQueryDto.prototype, "server_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Agency ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Agency ID must be at least 1' }),
    __metadata("design:type", Number)
], GpsMapQueryDto.prototype, "agency_id", void 0);
/**
 * DTO for interview detail request
 */
class InterviewDetailDto {
    /**
     * Server ID of the interview (required)
     */
    server_id;
}
exports.InterviewDetailDto = InterviewDetailDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Server ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Server ID must be at least 1' }),
    __metadata("design:type", Number)
], InterviewDetailDto.prototype, "server_id", void 0);
/**
 * DTO for GPS map search with additional filters
 */
class GpsMapSearchDto extends GpsMapQueryDto {
    /**
     * Maximum number of records to return
     */
    limit = 2000;
    /**
     * Offset for pagination
     */
    offset = 0;
}
exports.GpsMapSearchDto = GpsMapSearchDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Limit must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Limit must be at least 1' }),
    (0, class_validator_1.Max)(5000, { message: 'Limit must be at most 5000' }),
    __metadata("design:type", Number)
], GpsMapSearchDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Offset must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Offset must be at least 0' }),
    __metadata("design:type", Number)
], GpsMapSearchDto.prototype, "offset", void 0);
