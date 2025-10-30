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
exports.CatiAcProgressReportQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for CATI AC progress report query parameters
 */
class CatiAcProgressReportQueryDto {
    ac_code;
    ac_name;
    date;
    start_date;
    end_date;
}
exports.CatiAcProgressReportQueryDto = CatiAcProgressReportQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be positive' }),
    __metadata("design:type", Number)
], CatiAcProgressReportQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'AC name must be a string' }),
    __metadata("design:type", String)
], CatiAcProgressReportQueryDto.prototype, "ac_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Date must be in YYYY-MM-DD format' }),
    __metadata("design:type", String)
], CatiAcProgressReportQueryDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Start date must be in YYYY-MM-DD format' }),
    __metadata("design:type", String)
], CatiAcProgressReportQueryDto.prototype, "start_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'End date must be in YYYY-MM-DD format' }),
    __metadata("design:type", String)
], CatiAcProgressReportQueryDto.prototype, "end_date", void 0);
