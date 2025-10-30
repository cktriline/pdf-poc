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
exports.InterviewLogQueryDto = void 0;
require("reflect-metadata");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for Interview Log query parameters
 * Based on interview_log_api.md specifications
 */
class InterviewLogQueryDto {
    /**
     * Agency/State Team ID for filtering
     */
    agency_id;
    /**
     * Server ID for specific interview search
     */
    server_id;
    /**
     * Interview date filter (YYYY-MM-DD format)
     */
    interview_date;
    /**
     * Assembly Constituency code
     */
    ac_code;
    /**
     * Polling Station code
     */
    ps_code;
    /**
     * Enumerator User ID
     */
    user_id;
    /**
     * Interviewer ID
     */
    interviewer_id;
    /**
     * Device ID
     */
    device_id;
    /**
     * Respondent mobile number
     */
    mobile_no;
    /**
     * Audio QC status (0=NA, 1=Pending, 2=Completed)
     */
    audio_qc;
    /**
     * Audio QC result (0=NA, 1=Pass, 2=Fail, 3=Pending)
     */
    audio_qc_status;
    /**
     * Audio QC fail reason (1-8)
     */
    audio1_status;
    /**
     * Audio Re-QC status (0=NA, 1=Pass, 2=Fail, 3=Pending)
     */
    qc_recheck_status_audio;
    /**
     * Interview status (0,10,20,30,40,50,60,70,80,90)
     */
    status;
    /**
     * Server date filter
     */
    server_date;
    /**
     * Interview start time
     */
    start_time;
    /**
     * Interview end time
     */
    end_time;
    /**
     * IVR Call Report
     */
    broadcast_call_report;
    /**
     * IVR Status
     */
    broadcast_status;
    /**
     * Final outcome color (blue, green, red, amber)
     */
    outcome_color;
    /**
     * QC scenario color (blue, green, red, amber)
     */
    audio_1_quality;
    /**
     * QC recheck audio value
     */
    qc_recheck_audio_value;
    /**
     * QC scenario
     */
    qc_scenario;
    /**
     * Over achievement flag
     */
    over_achievement;
    /**
     * Collection device ID
     */
    collect_device_id;
}
exports.InterviewLogQueryDto = InterviewLogQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Agency ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Agency ID must be at least 1' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Server ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Server ID must be at least 1' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "server_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Interview date must be a string' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "interview_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be at least 1' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'PS code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'PS code must be at least 1' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "ps_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'User ID must be a string' }),
    (0, class_validator_1.Length)(1, 50, { message: 'User ID must be between 1 and 50 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Interviewer ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Interviewer ID must be at least 1' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Device ID must be a string' }),
    (0, class_validator_1.Length)(1, 100, { message: 'Device ID must be between 1 and 100 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "device_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    (0, class_validator_1.Length)(10, 15, { message: 'Mobile number must be between 10 and 15 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "mobile_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Audio QC must be an integer' }),
    (0, class_validator_1.IsIn)([0, 1, 2], { message: 'Audio QC must be 0 (NA), 1 (Pending), or 2 (Completed)' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "audio_qc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Audio QC status must be an integer' }),
    (0, class_validator_1.IsIn)([0, 1, 2, 3], { message: 'Audio QC status must be 0 (NA), 1 (Pass), 2 (Fail), or 3 (Pending)' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "audio_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Audio1 status must be an integer' }),
    (0, class_validator_1.IsIn)([1, 2, 3, 4, 5, 6, 7, 8], { message: 'Audio1 status must be between 1 and 8' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "audio1_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'QC recheck status audio must be an integer' }),
    (0, class_validator_1.IsIn)([0, 1, 2, 3], { message: 'QC recheck status audio must be 0 (NA), 1 (Pass), 2 (Fail), or 3 (Pending)' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "qc_recheck_status_audio", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Status must be an integer' }),
    (0, class_validator_1.IsIn)([0, 10, 20, 30, 40, 50, 60, 70, 80, 90], {
        message: 'Status must be one of: 0, 10, 20, 30, 40, 50, 60, 70, 80, 90'
    }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Server date must be a string' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "server_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Start time must be a string' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "start_time", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'End time must be a string' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "end_time", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Broadcast call report must be a string' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "broadcast_call_report", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Broadcast status must be an integer' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "broadcast_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Outcome color must be a string' }),
    (0, class_validator_1.IsIn)(['blue', 'green', 'red', 'amber'], { message: 'Outcome color must be blue, green, red, or amber' }),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "outcome_color", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'QC scenario color must be a string' }),
    (0, class_validator_1.IsIn)(['blue', 'green', 'red', 'amber'], { message: 'QC scenario color must be blue, green, red, or amber' })
    // qc_scenario_color?: string; // Column doesn't exist in MySQL
    /**
     * Audio quality
     */
    ,
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Audio 1 quality must be an integer' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "audio_1_quality", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'QC recheck audio value must be an integer' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "qc_recheck_audio_value", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'QC scenario must be an integer' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "qc_scenario", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Over achievement must be an integer' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'Over achievement must be 0 or 1' }),
    __metadata("design:type", Number)
], InterviewLogQueryDto.prototype, "over_achievement", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Collect device ID must be a string' }),
    (0, class_validator_1.Length)(1, 100, { message: 'Collect device ID must be between 1 and 100 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], InterviewLogQueryDto.prototype, "collect_device_id", void 0);
// Export the main DTO as default
exports.default = InterviewLogQueryDto;
