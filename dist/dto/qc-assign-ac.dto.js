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
exports.UpdateInterviewQcStatusDto = exports.QcInterviewListQueryDto = exports.QcUnassignAcDto = exports.QcAssignAcDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for QC Assign AC request
 */
class QcAssignAcDto {
    qc_id;
    ac_code;
}
exports.QcAssignAcDto = QcAssignAcDto;
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'QC ID must be a number' }),
    (0, class_validator_1.Min)(1, { message: 'QC ID must be positive' }),
    __metadata("design:type", Number)
], QcAssignAcDto.prototype, "qc_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'AC code must be a number' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be positive' }),
    __metadata("design:type", Number)
], QcAssignAcDto.prototype, "ac_code", void 0);
/**
 * DTO for QC Unassign AC request
 */
class QcUnassignAcDto {
    qc_id;
    ac_code;
}
exports.QcUnassignAcDto = QcUnassignAcDto;
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'QC ID must be a number' }),
    (0, class_validator_1.Min)(1, { message: 'QC ID must be positive' }),
    __metadata("design:type", Number)
], QcUnassignAcDto.prototype, "qc_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'AC code must be a number' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be positive' }),
    __metadata("design:type", Number)
], QcUnassignAcDto.prototype, "ac_code", void 0);
/**
 * DTO for QC Interview List query parameters
 */
class QcInterviewListQueryDto {
    audio_qc_status;
    gps_qc_status;
    page = 1;
    limit = 10;
}
exports.QcInterviewListQueryDto = QcInterviewListQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'Audio QC status must be a number' }),
    (0, class_validator_1.IsIn)([1, 2, 3], { message: 'Audio QC status must be 1 (Pass), 2 (Fail), or 3 (Pending)' }),
    __metadata("design:type", Number)
], QcInterviewListQueryDto.prototype, "audio_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'GPS QC status must be a number' }),
    (0, class_validator_1.IsIn)([1, 2, 3], { message: 'GPS QC status must be 1 (Pass), 2 (Fail), or 3 (Pending)' }),
    __metadata("design:type", Number)
], QcInterviewListQueryDto.prototype, "gps_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'Page must be a number' }),
    (0, class_validator_1.Min)(1, { message: 'Page must be at least 1' }),
    (0, class_validator_1.Max)(1000, { message: 'Page must not exceed 1000' }),
    __metadata("design:type", Number)
], QcInterviewListQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'Limit must be a number' }),
    (0, class_validator_1.Min)(1, { message: 'Limit must be at least 1' }),
    (0, class_validator_1.Max)(100, { message: 'Limit must not exceed 100' }),
    __metadata("design:type", Number)
], QcInterviewListQueryDto.prototype, "limit", void 0);
/**
 * DTO for updating interview QC status
 */
class UpdateInterviewQcStatusDto {
    audio_qc_status;
    gps_qc_status;
    audio_qc_rejection_level;
    audio_qc_assigned_date;
    qc_audio_status;
    qc_q2;
    qc_q3;
    qc_q4;
    qc_q5;
    qc_q6;
    qc_q7;
    qc_q8;
    audio_qc_complete_date;
}
exports.UpdateInterviewQcStatusDto = UpdateInterviewQcStatusDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'Audio QC status must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "audio_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'GPS QC status must be a number' }),
    (0, class_validator_1.IsIn)([1, 2, 3], { message: 'GPS QC status must be 1 (Pass), 2 (Fail), or 3 (Pending)' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "gps_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'Audio QC rejection level must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "audio_qc_rejection_level", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateInterviewQcStatusDto.prototype, "audio_qc_assigned_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC audio status must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "qc_audio_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC Q2 must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "qc_q2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC Q3 must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "qc_q3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC Q4 must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "qc_q4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC Q5 must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "qc_q5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC Q6 must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "qc_q6", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC Q7 must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "qc_q7", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC Q8 must be a number' }),
    __metadata("design:type", Number)
], UpdateInterviewQcStatusDto.prototype, "qc_q8", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateInterviewQcStatusDto.prototype, "audio_qc_complete_date", void 0);
