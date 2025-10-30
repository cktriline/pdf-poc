"use strict";
/**
 * QC Team Registration DTOs
 * PRIMARY USED IN PMT DASHBOARD - Data transfer objects for QC team registration functionality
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
exports.QCTeamRegistrationUpdateDto = exports.QCTeamRegistrationCreateDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class QCTeamRegistrationCreateDto {
    agency_name;
    status;
    unique_id;
    password;
}
exports.QCTeamRegistrationCreateDto = QCTeamRegistrationCreateDto;
__decorate([
    (0, class_validator_1.IsString)({ message: 'Agency name must be a string' }),
    (0, class_validator_1.MinLength)(1, { message: 'Agency name cannot be empty' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Agency name cannot exceed 100 characters' }),
    __metadata("design:type", String)
], QCTeamRegistrationCreateDto.prototype, "agency_name", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Status must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'Status must be 0 (Inactive) or 1 (Active)' }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], QCTeamRegistrationCreateDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Unique ID must be a string' }),
    (0, class_validator_1.MinLength)(1, { message: 'Unique ID cannot be empty' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Unique ID cannot exceed 50 characters' }),
    __metadata("design:type", String)
], QCTeamRegistrationCreateDto.prototype, "unique_id", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Password must be a string' }),
    (0, class_validator_1.MinLength)(6, { message: 'Password must be at least 6 characters long' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Password cannot exceed 100 characters' }),
    __metadata("design:type", String)
], QCTeamRegistrationCreateDto.prototype, "password", void 0);
class QCTeamRegistrationUpdateDto {
    agency_name;
    status;
    unique_id;
    password;
}
exports.QCTeamRegistrationUpdateDto = QCTeamRegistrationUpdateDto;
__decorate([
    (0, class_validator_1.IsString)({ message: 'Agency name must be a string' }),
    (0, class_validator_1.MinLength)(1, { message: 'Agency name cannot be empty' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Agency name cannot exceed 100 characters' }),
    __metadata("design:type", String)
], QCTeamRegistrationUpdateDto.prototype, "agency_name", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Status must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'Status must be 0 (Inactive) or 1 (Active)' }),
    (0, class_transformer_1.Transform)(({ value }) => Number(value)),
    __metadata("design:type", Number)
], QCTeamRegistrationUpdateDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Unique ID must be a string' }),
    (0, class_validator_1.MinLength)(1, { message: 'Unique ID cannot be empty' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Unique ID cannot exceed 50 characters' }),
    __metadata("design:type", String)
], QCTeamRegistrationUpdateDto.prototype, "unique_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Password must be a string' }),
    (0, class_transformer_1.Transform)(({ value }) => value === '' ? undefined : value),
    __metadata("design:type", String)
], QCTeamRegistrationUpdateDto.prototype, "password", void 0);
