"use strict";
/**
 * Interview Date Wise Report API DTOs
 * PRIMARY USED IN PMT DASHBOARD - Data Transfer Objects for Interview Date Wise Report functionality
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
exports.InterviewDateWiseDto = void 0;
const class_validator_1 = require("class-validator");
// No parameters needed as per MD file - endpoint does not accept any URL parameters
class InterviewDateWiseDto {
    // This endpoint does not accept any URL parameters as per MD file documentation
    // Adding an optional property to satisfy the validation middleware
    _; // Placeholder property to prevent validation errors
}
exports.InterviewDateWiseDto = InterviewDateWiseDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], InterviewDateWiseDto.prototype, "_", void 0);
