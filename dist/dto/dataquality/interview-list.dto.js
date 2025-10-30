"use strict";
/**
 * Interview List API DTOs
 * PRIMARY USED IN PMT DASHBOARD - Data Transfer Objects for Interview List functionality
 */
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
exports.InterviewListDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class InterviewListDto {
    server_id;
    interview_date;
    ac_code;
    interviewer_id;
    qc_date;
    qc_date_array;
    qc_id;
    audio_qc_status;
    audio1_status;
    status;
    tele_qc_status;
    gps_qc_status;
    broadcast_status;
    over_achievement;
    ps_code;
    device_id;
    collect_device_id;
}
exports.InterviewListDto = InterviewListDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewListDto.prototype, "server_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], InterviewListDto.prototype, "interview_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewListDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewListDto.prototype, "qc_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], InterviewListDto.prototype, "qc_date_array", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "qc_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "audio_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "audio1_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)()
    // qc_scenario_color?: string; // Column doesn't exist in MySQL
    ,
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "tele_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "gps_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "broadcast_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "over_achievement", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewListDto.prototype, "ps_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewListDto.prototype, "device_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewListDto.prototype, "collect_device_id", void 0);
