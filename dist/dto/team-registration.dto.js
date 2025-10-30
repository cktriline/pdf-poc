"use strict";
/**
 * Team Registration DTOs
 *
 * Data Transfer Objects for Team Registration API request/response validation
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
exports.TeamRegistrationFiltersResponseDto = exports.TeamRegistrationListResponseDto = exports.TeamRegistrationResponseDto = exports.TeamRegistrationListQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class TeamRegistrationListQueryDto {
    agency_id;
    agency_name;
    username;
    status;
    page = 1;
    limit = 20;
}
exports.TeamRegistrationListQueryDto = TeamRegistrationListQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TeamRegistrationListQueryDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationListQueryDto.prototype, "agency_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TeamRegistrationListQueryDto.prototype, "username", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsIn)([0, 1]),
    __metadata("design:type", Number)
], TeamRegistrationListQueryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], TeamRegistrationListQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], TeamRegistrationListQueryDto.prototype, "limit", void 0);
class TeamRegistrationResponseDto {
    agency_id;
    agency_name;
    username;
    qc_agency;
    total_ac;
    total_interviews_conducted;
    valid;
    rejected;
    under_qc;
    show_second_level_column;
    status;
}
exports.TeamRegistrationResponseDto = TeamRegistrationResponseDto;
class TeamRegistrationListResponseDto {
    team_registrations;
    total_count;
    current_page;
    total_pages;
    has_next;
    has_previous;
}
exports.TeamRegistrationListResponseDto = TeamRegistrationListResponseDto;
class TeamRegistrationFiltersResponseDto {
    agencies;
    qc_agencies;
    statuses;
}
exports.TeamRegistrationFiltersResponseDto = TeamRegistrationFiltersResponseDto;
