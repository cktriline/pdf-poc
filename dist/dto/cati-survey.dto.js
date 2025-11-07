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
exports.CatiSurveyUnassignmentDto = exports.CatiAssignmentValidationDto = exports.CatiAssignmentStatsDto = exports.CatiSurveyAssignmentResponseDto = exports.CatiSurveyAssignmentDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for CATI Survey Assignment Request
 */
class CatiSurveyAssignmentDto {
    teleform_user_id;
    ac_code;
}
exports.CatiSurveyAssignmentDto = CatiSurveyAssignmentDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], CatiSurveyAssignmentDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], CatiSurveyAssignmentDto.prototype, "ac_code", void 0);
/**
 * DTO for CATI Survey Assignment Response
 */
class CatiSurveyAssignmentResponseDto {
    assigned_count;
    teleform_user_id;
    ac_code;
    assignment_date;
    assigned_phones;
    message;
}
exports.CatiSurveyAssignmentResponseDto = CatiSurveyAssignmentResponseDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiSurveyAssignmentResponseDto.prototype, "assigned_count", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CatiSurveyAssignmentResponseDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CatiSurveyAssignmentResponseDto.prototype, "ac_code", void 0);
/**
 * DTO for Assignment Statistics
 */
class CatiAssignmentStatsDto {
    total_available;
    assigned_in_batch;
    remaining_available;
    ac_code;
    teleform_user_id;
}
exports.CatiAssignmentStatsDto = CatiAssignmentStatsDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAssignmentStatsDto.prototype, "total_available", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAssignmentStatsDto.prototype, "assigned_in_batch", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAssignmentStatsDto.prototype, "remaining_available", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CatiAssignmentStatsDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CatiAssignmentStatsDto.prototype, "teleform_user_id", void 0);
/**
 * DTO for Assignment Validation
 */
class CatiAssignmentValidationDto {
    isValid;
    errors;
    acCodeExists;
    telecallerExists;
    availableDataCount;
}
exports.CatiAssignmentValidationDto = CatiAssignmentValidationDto;
/**
 * DTO for CATI Survey Unassignment Request
 */
class CatiSurveyUnassignmentDto {
    teleform_user_id;
    ac_code;
}
exports.CatiSurveyUnassignmentDto = CatiSurveyUnassignmentDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], CatiSurveyUnassignmentDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], CatiSurveyUnassignmentDto.prototype, "ac_code", void 0);
