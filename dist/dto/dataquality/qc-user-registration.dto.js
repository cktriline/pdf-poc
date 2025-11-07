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
exports.QCAssignmentDto = exports.QCUserVerifyDto = exports.QCUserUpdateDto = exports.QCUserRegistrationQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class QCUserRegistrationQueryDto {
    qc_id;
    name;
    mobile_number;
    status;
    gps;
    audio;
    clientaudiocheck;
}
exports.QCUserRegistrationQueryDto = QCUserRegistrationQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'QC ID must be a number' }),
    (0, class_transformer_1.Transform)(({ value }) => value ? Number(value) : undefined),
    __metadata("design:type", Number)
], QCUserRegistrationQueryDto.prototype, "qc_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Name must be a string' }),
    __metadata("design:type", String)
], QCUserRegistrationQueryDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    __metadata("design:type", String)
], QCUserRegistrationQueryDto.prototype, "mobile_number", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Status must be a number' }),
    (0, class_validator_1.IsIn)([1, 2], { message: 'Status must be 1 (Active) or 2 (Inactive)' }),
    (0, class_transformer_1.Transform)(({ value }) => value ? Number(value) : undefined),
    __metadata("design:type", Number)
], QCUserRegistrationQueryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'GPS permission must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'GPS permission must be 0 (Disabled) or 1 (Enabled)' }),
    (0, class_transformer_1.Transform)(({ value }) => value ? Number(value) : undefined),
    __metadata("design:type", Number)
], QCUserRegistrationQueryDto.prototype, "gps", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Audio permission must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'Audio permission must be 0 (Disabled) or 1 (Enabled)' }),
    (0, class_transformer_1.Transform)(({ value }) => value ? Number(value) : undefined),
    __metadata("design:type", Number)
], QCUserRegistrationQueryDto.prototype, "audio", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Client audio check permission must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'Client audio check permission must be 0 (Disabled) or 1 (Enabled)' }),
    (0, class_transformer_1.Transform)(({ value }) => value ? Number(value) : undefined),
    __metadata("design:type", Number)
], QCUserRegistrationQueryDto.prototype, "clientaudiocheck", void 0);
class QCUserUpdateDto {
    qc_id;
    name;
    mobile_number;
    status;
    audio;
    gps;
    clientaudiocheck;
    tele;
}
exports.QCUserUpdateDto = QCUserUpdateDto;
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'QC ID must be a number' }),
    __metadata("design:type", Number)
], QCUserUpdateDto.prototype, "qc_id", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Name must be a string' }),
    (0, class_validator_1.MinLength)(1, { message: 'Name cannot be empty' }),
    (0, class_validator_1.MaxLength)(60, { message: 'Name cannot exceed 60 characters' }),
    __metadata("design:type", String)
], QCUserUpdateDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    (0, class_validator_1.MinLength)(10, { message: 'Mobile number must be at least 10 digits' }),
    (0, class_validator_1.MaxLength)(10, { message: 'Mobile number must be exactly 10 digits' }),
    __metadata("design:type", String)
], QCUserUpdateDto.prototype, "mobile_number", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Status must be a number' }),
    (0, class_validator_1.IsIn)([1, 2], { message: 'Status must be 1 (Active) or 2 (Inactive)' }),
    __metadata("design:type", Number)
], QCUserUpdateDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Audio permission must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'Audio permission must be 0 (Disabled) or 1 (Enabled)' }),
    (0, class_transformer_1.Transform)(({ value }) => value === undefined ? 0 : Number(value)),
    __metadata("design:type", Number)
], QCUserUpdateDto.prototype, "audio", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'GPS permission must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'GPS permission must be 0 (Disabled) or 1 (Enabled)' }),
    (0, class_transformer_1.Transform)(({ value }) => value === undefined ? 0 : Number(value)),
    __metadata("design:type", Number)
], QCUserUpdateDto.prototype, "gps", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Client audio check permission must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'Client audio check permission must be 0 (Disabled) or 1 (Enabled)' }),
    (0, class_transformer_1.Transform)(({ value }) => value === undefined ? 0 : Number(value)),
    __metadata("design:type", Number)
], QCUserUpdateDto.prototype, "clientaudiocheck", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Tele permission must be a number' }),
    (0, class_validator_1.IsIn)([0, 1], { message: 'Tele permission must be 0 (Disabled) or 1 (Enabled)' }),
    (0, class_transformer_1.Transform)(({ value }) => value === undefined ? 0 : Number(value)),
    __metadata("design:type", Number)
], QCUserUpdateDto.prototype, "tele", void 0);
class QCUserVerifyDto {
    qc_id;
    mobile_number;
}
exports.QCUserVerifyDto = QCUserVerifyDto;
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'QC ID must be a number' }),
    __metadata("design:type", Number)
], QCUserVerifyDto.prototype, "qc_id", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    (0, class_validator_1.MinLength)(10, { message: 'Mobile number must be at least 10 digits' }),
    (0, class_validator_1.MaxLength)(10, { message: 'Mobile number must be exactly 10 digits' }),
    __metadata("design:type", String)
], QCUserVerifyDto.prototype, "mobile_number", void 0);
class QCAssignmentDto {
    qc_user_id;
    ac_codes;
    interviewer_ids;
}
exports.QCAssignmentDto = QCAssignmentDto;
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'QC user ID must be a number' }),
    (0, class_transformer_1.Transform)(({ value }) => {
        const parsed = parseInt(value);
        return isNaN(parsed) ? value : parsed;
    }),
    __metadata("design:type", Number)
], QCAssignmentDto.prototype, "qc_user_id", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'AC codes must be an array' }),
    (0, class_validator_1.IsNumber)({}, { each: true, message: 'Each AC code must be a number' }),
    (0, class_transformer_1.Transform)(({ value }) => value.map((v) => parseInt(v))),
    __metadata("design:type", Array)
], QCAssignmentDto.prototype, "ac_codes", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Interviewer IDs must be an array' }),
    (0, class_validator_1.IsString)({ each: true, message: 'Each interviewer ID must be a string' }),
    __metadata("design:type", Array)
], QCAssignmentDto.prototype, "interviewer_ids", void 0);
