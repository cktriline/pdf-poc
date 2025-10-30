"use strict";
/**
 * Master AC Index DTOs
 * Data Transfer Objects for Master AC Index operations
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
exports.MasterACIndexUpdateDto = exports.MasterACIndexSearchQueryDto = exports.MasterACIndexSearchDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * Master AC Index Search DTO
 * For filtering and searching Master AC Index records
 */
class MasterACIndexSearchDto {
    ac_code;
    ac_name;
    agency_id;
    page = 1;
    limit = 20;
}
exports.MasterACIndexSearchDto = MasterACIndexSearchDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    __metadata("design:type", Number)
], MasterACIndexSearchDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'AC name must be a string' }),
    (0, class_validator_1.Length)(1, 255, { message: 'AC name must be between 1 and 255 characters' }),
    __metadata("design:type", String)
], MasterACIndexSearchDto.prototype, "ac_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Agency ID must be an integer' }),
    __metadata("design:type", Number)
], MasterACIndexSearchDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Page must be at least 1' }),
    __metadata("design:type", Number)
], MasterACIndexSearchDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Limit must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Limit must be at least 1' }),
    (0, class_validator_1.Max)(100, { message: 'Limit cannot exceed 100' }),
    __metadata("design:type", Number)
], MasterACIndexSearchDto.prototype, "limit", void 0);
/**
 * Master AC Index Search Query DTO
 * For specific search operations with limited filters
 */
class MasterACIndexSearchQueryDto {
    agency_id;
    ac_code;
    page = 1;
    limit = 20;
}
exports.MasterACIndexSearchQueryDto = MasterACIndexSearchQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Agency ID must be an integer' }),
    __metadata("design:type", Number)
], MasterACIndexSearchQueryDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    __metadata("design:type", Number)
], MasterACIndexSearchQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Page must be at least 1' }),
    __metadata("design:type", Number)
], MasterACIndexSearchQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Limit must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Limit must be at least 1' }),
    (0, class_validator_1.Max)(100, { message: 'Limit cannot exceed 100' }),
    __metadata("design:type", Number)
], MasterACIndexSearchQueryDto.prototype, "limit", void 0);
/**
 * Master AC Index Update DTO
 * For updating agency assignment to AC
 * Note: ac_code comes from query parameter, not request body
 */
class MasterACIndexUpdateDto {
    agency_id;
}
exports.MasterACIndexUpdateDto = MasterACIndexUpdateDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Agency ID must be an integer' }),
    __metadata("design:type", Number)
], MasterACIndexUpdateDto.prototype, "agency_id", void 0);
