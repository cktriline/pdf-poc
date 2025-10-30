"use strict";
/**
 * Authentication DTOs
 * Data Transfer Objects for authentication and user management with validation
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
exports.PaginatedUsersResponseDto = exports.LoginResponseDto = exports.RoleResponseDto = exports.UserResponseDto = exports.RoleFiltersDto = exports.UpdateRoleDto = exports.CreateRoleDto = exports.UserFiltersDto = exports.UpdateUserDto = exports.RefreshTokenDto = exports.RegisterUserDto = exports.MobileLoginDto = exports.LoginDto = void 0;
require("reflect-metadata");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
// Authentication DTOs
class LoginDto {
    uniqueId;
    password;
}
exports.LoginDto = LoginDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Unique ID is required' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Unique ID too long' }),
    __metadata("design:type", String)
], LoginDto.prototype, "uniqueId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Password is required' }),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
class MobileLoginDto {
    uniqueId;
    mobile;
}
exports.MobileLoginDto = MobileLoginDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Unique ID is required' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Unique ID too long' }),
    __metadata("design:type", String)
], MobileLoginDto.prototype, "uniqueId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Mobile number is required' }),
    (0, class_validator_1.MinLength)(1, { message: 'Mobile number is required' }),
    (0, class_validator_1.MaxLength)(15, { message: 'Mobile number too long' }),
    __metadata("design:type", String)
], MobileLoginDto.prototype, "mobile", void 0);
class RegisterUserDto {
    uniqueId;
    email;
    password;
    firstName;
    lastName;
    portalSlug;
    roleId;
    mobile;
    agency;
}
exports.RegisterUserDto = RegisterUserDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Unique ID is required' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Unique ID too long' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "uniqueId", void 0);
__decorate([
    (0, class_validator_1.IsEmail)({}, { message: 'Invalid email format' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Password is required' }),
    (0, class_validator_1.MinLength)(8, { message: 'Password must be at least 8 characters' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'First name is required' }),
    (0, class_validator_1.MaxLength)(100, { message: 'First name too long' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "firstName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Last name is required' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Last name too long' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "lastName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(100, { message: 'Portal slug too long' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "portalSlug", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Role ID must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], RegisterUserDto.prototype, "roleId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Mobile number is required' }),
    (0, class_validator_1.MaxLength)(15, { message: 'Mobile number too long' }),
    __metadata("design:type", String)
], RegisterUserDto.prototype, "mobile", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Agency ID must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], RegisterUserDto.prototype, "agency", void 0);
class RefreshTokenDto {
    refreshToken;
}
exports.RefreshTokenDto = RefreshTokenDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Refresh token is required' }),
    __metadata("design:type", String)
], RefreshTokenDto.prototype, "refreshToken", void 0);
// User Management DTOs
class UpdateUserDto {
    email;
    firstName;
    lastName;
    portalSlug;
    roleId;
    mobile;
    agency;
    isActive;
}
exports.UpdateUserDto = UpdateUserDto;
__decorate([
    (0, class_validator_1.IsEmail)({}, { message: 'Invalid email format' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'First name is required' }),
    (0, class_validator_1.MaxLength)(100, { message: 'First name too long' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "firstName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Last name is required' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Last name too long' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "lastName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(100, { message: 'Portal slug too long' }),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "portalSlug", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Role ID must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateUserDto.prototype, "roleId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(15, { message: 'Mobile number too long' }),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "mobile", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Agency ID must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateUserDto.prototype, "agency", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (typeof value === 'string') {
            return value === 'true';
        }
        return value;
    }),
    __metadata("design:type", Boolean)
], UpdateUserDto.prototype, "isActive", void 0);
class UserFiltersDto {
    roleId;
    isActive;
    search;
    page;
    limit;
}
exports.UserFiltersDto = UserFiltersDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Role ID must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UserFiltersDto.prototype, "roleId", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (typeof value === 'string') {
            return value === 'true';
        }
        return value;
    }),
    __metadata("design:type", Boolean)
], UserFiltersDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(100, { message: 'Search term too long' }),
    __metadata("design:type", String)
], UserFiltersDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Page must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UserFiltersDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Limit must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UserFiltersDto.prototype, "limit", void 0);
// Role Management DTOs
class CreateRoleDto {
    name;
    displayName;
    description;
    level;
    isActive;
}
exports.CreateRoleDto = CreateRoleDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Role name is required' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Role name too long' }),
    __metadata("design:type", String)
], CreateRoleDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Display name is required' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Display name too long' }),
    __metadata("design:type", String)
], CreateRoleDto.prototype, "displayName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(500, { message: 'Description too long' }),
    __metadata("design:type", String)
], CreateRoleDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Level must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], CreateRoleDto.prototype, "level", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (typeof value === 'string') {
            return value === 'true';
        }
        return value;
    }),
    __metadata("design:type", Boolean)
], CreateRoleDto.prototype, "isActive", void 0);
class UpdateRoleDto {
    name;
    displayName;
    description;
    level;
    isActive;
}
exports.UpdateRoleDto = UpdateRoleDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Role name is required' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Role name too long' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateRoleDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Display name is required' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Display name too long' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateRoleDto.prototype, "displayName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(500, { message: 'Description too long' }),
    __metadata("design:type", String)
], UpdateRoleDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)({ message: 'Level must be a positive integer' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateRoleDto.prototype, "level", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (typeof value === 'string') {
            return value === 'true';
        }
        return value;
    }),
    __metadata("design:type", Boolean)
], UpdateRoleDto.prototype, "isActive", void 0);
class RoleFiltersDto {
    isActive;
}
exports.RoleFiltersDto = RoleFiltersDto;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (typeof value === 'string') {
            return value === 'true';
        }
        return value;
    }),
    __metadata("design:type", Boolean)
], RoleFiltersDto.prototype, "isActive", void 0);
// Response DTOs
class UserResponseDto {
    id;
    uniqueId;
    email;
    firstName;
    lastName;
    portalSlug;
    roleId;
    mobile;
    agency;
    isActive;
    lastLoginAt;
    createdAt;
    updatedAt;
    roleName;
    roleDisplayName;
    roleLevel;
}
exports.UserResponseDto = UserResponseDto;
class RoleResponseDto {
    id;
    name;
    displayName;
    description;
    level;
    isActive;
    createdAt;
    updatedAt;
    userCount;
}
exports.RoleResponseDto = RoleResponseDto;
class LoginResponseDto {
    token;
    refreshToken;
    user;
}
exports.LoginResponseDto = LoginResponseDto;
class PaginatedUsersResponseDto {
    users;
    pagination;
}
exports.PaginatedUsersResponseDto = PaginatedUsersResponseDto;
