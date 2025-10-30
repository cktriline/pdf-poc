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
exports.ReQCToggleDto = exports.TeamRegistrationUpdateDto = exports.TeamRegistrationNewDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class TeamRegistrationNewDto {
    // Agency table fields (analytics database)
    agency_name;
    qc_agency_id;
    show_second_level_column; // 1 = Yes, 2 = No
    status; // 1 = Active, 0 = Inactive
    qa_id;
    // Users table fields (main database)
    unique_id;
    first_name;
    last_name;
    email;
    password;
}
exports.TeamRegistrationNewDto = TeamRegistrationNewDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationNewDto.prototype, "agency_name", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationNewDto.prototype, "qc_agency_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationNewDto.prototype, "show_second_level_column", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationNewDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationNewDto.prototype, "qa_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationNewDto.prototype, "unique_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationNewDto.prototype, "first_name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationNewDto.prototype, "last_name", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], TeamRegistrationNewDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], TeamRegistrationNewDto.prototype, "password", void 0);
class TeamRegistrationUpdateDto {
    // Agency table fields (analytics database)
    agency_name;
    qc_agency_id;
    show_second_level_column; // 1 = Yes, 2 = No
    status; // 1 = Active, 0 = Inactive
    qa_id;
    // Users table fields (main database)
    unique_id;
    first_name;
    last_name;
    email;
    password; // Optional for updates
}
exports.TeamRegistrationUpdateDto = TeamRegistrationUpdateDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationUpdateDto.prototype, "agency_name", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationUpdateDto.prototype, "qc_agency_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationUpdateDto.prototype, "show_second_level_column", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationUpdateDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationUpdateDto.prototype, "qa_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationUpdateDto.prototype, "unique_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationUpdateDto.prototype, "first_name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationUpdateDto.prototype, "last_name", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], TeamRegistrationUpdateDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value === '' ? undefined : value),
    __metadata("design:type", String)
], TeamRegistrationUpdateDto.prototype, "password", void 0);
class ReQCToggleDto {
    agency_id;
    data_send_for_reqc; // 1 = Enable, 2 = Disable
}
exports.ReQCToggleDto = ReQCToggleDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ReQCToggleDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ReQCToggleDto.prototype, "data_send_for_reqc", void 0);
