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
exports.QcUserWiseDataQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for QC User Wise Data query parameters
 */
class QcUserWiseDataQueryDto {
    qc_code;
    ac_id;
    qc_user_status;
    date_from;
    date_to;
    audio_qc_assigned_date_from;
    audio_qc_assigned_date_to;
    audio_qc_complete_date_from;
    audio_qc_complete_date_to;
}
exports.QcUserWiseDataQueryDto = QcUserWiseDataQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC code must be a number' }),
    __metadata("design:type", Number)
], QcUserWiseDataQueryDto.prototype, "qc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'AC ID must be a number' }),
    __metadata("design:type", Number)
], QcUserWiseDataQueryDto.prototype, "ac_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'QC user status must be a number' }),
    __metadata("design:type", Number)
], QcUserWiseDataQueryDto.prototype, "qc_user_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Date from must be a string' }),
    __metadata("design:type", String)
], QcUserWiseDataQueryDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Date to must be a string' }),
    __metadata("design:type", String)
], QcUserWiseDataQueryDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Audio QC assigned date from must be a string' }),
    __metadata("design:type", String)
], QcUserWiseDataQueryDto.prototype, "audio_qc_assigned_date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Audio QC assigned date to must be a string' }),
    __metadata("design:type", String)
], QcUserWiseDataQueryDto.prototype, "audio_qc_assigned_date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Audio QC complete date from must be a string' }),
    __metadata("design:type", String)
], QcUserWiseDataQueryDto.prototype, "audio_qc_complete_date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Audio QC complete date to must be a string' }),
    __metadata("design:type", String)
], QcUserWiseDataQueryDto.prototype, "audio_qc_complete_date_to", void 0);
