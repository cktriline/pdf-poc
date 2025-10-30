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
exports.CallDetailQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for Call Detail query parameters
 */
class CallDetailQueryDto {
    teleform_user_id;
    ac_code;
    call_received;
    duration;
    filter;
    date;
    date_from;
    date_to;
    page = 1;
    limit = 100;
}
exports.CallDetailQueryDto = CallDetailQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Teleform User ID must be an integer' }),
    __metadata("design:type", Number)
], CallDetailQueryDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC Code must be an integer' }),
    __metadata("design:type", Number)
], CallDetailQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Call Received must be 0 or 1' }),
    (0, class_validator_1.Min)(0, { message: 'Call Received must be 0 or 1' }),
    (0, class_validator_1.Max)(1, { message: 'Call Received must be 0 or 1' }),
    __metadata("design:type", Number)
], CallDetailQueryDto.prototype, "call_received", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Duration must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Duration must be positive' }),
    __metadata("design:type", Number)
], CallDetailQueryDto.prototype, "duration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['today', 'week'], { message: 'Filter must be either today or week' }),
    __metadata("design:type", String)
], CallDetailQueryDto.prototype, "filter", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Date must be a valid date (YYYY-MM-DD)' }),
    __metadata("design:type", String)
], CallDetailQueryDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Date from must be a valid date (YYYY-MM-DD)' }),
    __metadata("design:type", String)
], CallDetailQueryDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Date to must be a valid date (YYYY-MM-DD)' }),
    __metadata("design:type", String)
], CallDetailQueryDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Page must be at least 1' }),
    __metadata("design:type", Number)
], CallDetailQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Limit must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Limit must be at least 1' }),
    (0, class_validator_1.Max)(1000, { message: 'Limit cannot exceed 1000' }),
    __metadata("design:type", Number)
], CallDetailQueryDto.prototype, "limit", void 0);
