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
exports.TeleformUserVerificationDto = exports.TeleformUserQueryDto = exports.UpdateTeleformUserDto = exports.CreateTeleformUserDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for creating a teleform user
 */
class CreateTeleformUserDto {
    teleform_user_id;
    name;
    mobile_number;
    form_id;
    fill_form = 0;
    form_data = 0;
    qc = 0;
    qc_recheck = 0;
    supervisor_id = 1;
    agency_id = 1;
    telecalling_group_id = 1;
    under_training = 0;
    status = 1;
}
exports.CreateTeleformUserDto = CreateTeleformUserDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Teleform user ID must be an integer' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Teleform user ID is required' }),
    (0, class_validator_1.Min)(1, { message: 'Teleform user ID must be a positive number' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Name must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Name is required' }),
    (0, class_validator_1.MinLength)(1, { message: 'Name must not be empty' }),
    (0, class_validator_1.MaxLength)(60, { message: 'Name must not exceed 60 characters' }),
    __metadata("design:type", String)
], CreateTeleformUserDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Mobile number is required' }),
    (0, class_validator_1.Matches)(/^[0-9]{10}$/, { message: 'Mobile number must be exactly 10 digits' }),
    __metadata("design:type", String)
], CreateTeleformUserDto.prototype, "mobile_number", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Form ID must be an integer' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Form ID is required' }),
    (0, class_validator_1.Min)(1, { message: 'Form ID must be a positive number' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "form_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Fill form must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Fill form must be non-negative' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "fill_form", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Form data must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Form data must be non-negative' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "form_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'QC must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'QC must be non-negative' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "qc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'QC recheck must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'QC recheck must be non-negative' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "qc_recheck", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Supervisor ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Supervisor ID must be a positive number' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "supervisor_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Agency ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Agency ID must be a positive number' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Telecalling group ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Telecalling group ID must be a positive number' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "telecalling_group_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Under training must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Under training must be 0 or 1' }),
    (0, class_validator_1.Max)(1, { message: 'Under training must be 0 or 1' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "under_training", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Status must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Status must be non-negative' }),
    (0, class_validator_1.Max)(1, { message: 'Status must be 0 or 1' }),
    __metadata("design:type", Number)
], CreateTeleformUserDto.prototype, "status", void 0);
/**
 * DTO for updating a teleform user
 */
class UpdateTeleformUserDto {
    name;
    mobile_number;
    form_id;
    fill_form;
    form_data;
    qc;
    qc_recheck;
    supervisor_id;
    agency_id;
    telecalling_group_id;
    under_training;
    status;
}
exports.UpdateTeleformUserDto = UpdateTeleformUserDto;
__decorate([
    (0, class_validator_1.IsString)({ message: 'Name must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Name is required' }),
    (0, class_validator_1.MinLength)(1, { message: 'Name must not be empty' }),
    (0, class_validator_1.MaxLength)(60, { message: 'Name must not exceed 60 characters' }),
    __metadata("design:type", String)
], UpdateTeleformUserDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Mobile number is required' }),
    (0, class_validator_1.Matches)(/^[0-9]{10}$/, { message: 'Mobile number must be exactly 10 digits' }),
    __metadata("design:type", String)
], UpdateTeleformUserDto.prototype, "mobile_number", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Form ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Form ID must be a positive number' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "form_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Fill form must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Fill form must be non-negative' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "fill_form", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Form data must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Form data must be non-negative' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "form_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'QC must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'QC must be non-negative' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "qc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'QC recheck must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'QC recheck must be non-negative' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "qc_recheck", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Supervisor ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Supervisor ID must be a positive number' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "supervisor_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Agency ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Agency ID must be a positive number' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Telecalling group ID must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Telecalling group ID must be a positive number' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "telecalling_group_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Under training must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Under training must be 0 or 1' }),
    (0, class_validator_1.Max)(1, { message: 'Under training must be 0 or 1' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "under_training", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Status must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Status must be non-negative' }),
    (0, class_validator_1.Max)(1, { message: 'Status must be 0 or 1' }),
    __metadata("design:type", Number)
], UpdateTeleformUserDto.prototype, "status", void 0);
/**
 * DTO for teleform user query filters
 */
class TeleformUserQueryDto {
    teleform_user_id;
    mobile_number;
    name;
    form_id;
    fill_form;
    qc;
    supervisor_id;
    agency_id;
    telecalling_group_id;
    under_training;
    status;
    page = 1;
    limit = 10;
    search;
}
exports.TeleformUserQueryDto = TeleformUserQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'Teleform user ID must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    __metadata("design:type", String)
], TeleformUserQueryDto.prototype, "mobile_number", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Name must be a string' }),
    __metadata("design:type", String)
], TeleformUserQueryDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'Form ID must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "form_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'Fill form must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "fill_form", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'QC must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "qc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'Supervisor ID must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "supervisor_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'Agency ID must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'Telecalling group ID must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "telecalling_group_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'Under training must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "under_training", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsInt)({ message: 'Status must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : 1),
    (0, class_validator_1.IsInt)({ message: 'Page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Page must be at least 1' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : 10),
    (0, class_validator_1.IsInt)({ message: 'Limit must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Limit must be at least 1' }),
    (0, class_validator_1.Max)(10000, { message: 'Limit must not exceed 10000' }),
    __metadata("design:type", Number)
], TeleformUserQueryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Search must be a string' }),
    __metadata("design:type", String)
], TeleformUserQueryDto.prototype, "search", void 0);
/**
 * DTO for teleform user verification
 */
class TeleformUserVerificationDto {
    teleform_user_id;
    mobile_number;
}
exports.TeleformUserVerificationDto = TeleformUserVerificationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsInt)({ message: 'Teleform user ID must be an integer' }),
    __metadata("design:type", Number)
], TeleformUserVerificationDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Mobile number must be a string' }),
    (0, class_validator_1.Matches)(/^[0-9]{10}$/, { message: 'Mobile number must be exactly 10 digits' }),
    __metadata("design:type", String)
], TeleformUserVerificationDto.prototype, "mobile_number", void 0);
