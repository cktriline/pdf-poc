"use strict";
/**
 * User Service
 * Business logic layer for user management operations
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const base_service_1 = require("./base.service");
const user_repository_1 = require("../repositories/user.repository");
const role_repository_1 = require("../repositories/role.repository");
const errors_1 = require("../utils/errors");
class UserService extends base_service_1.BaseService {
    userRepository;
    roleRepository;
    constructor(userRepository, roleRepository) {
        super();
        this.userRepository = userRepository || new user_repository_1.UserRepository();
        this.roleRepository = roleRepository || new role_repository_1.RoleRepository();
    }
    /**
     * Get all users with filters and pagination
     */
    async getAllUsers(filters, pagination) {
        this.logInfo('Getting all users', { filters, pagination });
        const result = await this.userRepository.findAll(filters, pagination);
        this.logInfo('Users retrieved successfully', {
            count: result.users.length,
            total: result.pagination.total,
            page: result.pagination.page
        });
        return result;
    }
    /**
     * Get user by ID
     */
    async getUserById(id) {
        this.logInfo('Getting user by ID', { id });
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new errors_1.AppError('User not found', 404);
        }
        this.logInfo('User retrieved successfully', {
            userId: user.id,
            uniqueId: user.uniqueId
        });
        return user;
    }
    /**
     * Get user by unique ID
     */
    async getUserByUniqueId(uniqueId) {
        this.logInfo('Getting user by unique ID', { uniqueId });
        const user = await this.userRepository.findByUniqueId(uniqueId);
        if (!user) {
            throw new errors_1.AppError('User not found', 404);
        }
        this.logInfo('User retrieved successfully by unique ID', {
            userId: user.id,
            uniqueId: user.uniqueId
        });
        return user;
    }
    /**
     * Create new user
     */
    async createUser(userData, createdBy) {
        this.logInfo('Creating new user', {
            email: userData.email,
            uniqueId: userData.uniqueId,
            createdBy
        });
        // Validate role exists
        const role = await this.roleRepository.findById(userData.roleId);
        if (!role || !role.isActive) {
            throw new errors_1.AppError('Invalid role', 400);
        }
        // Check if unique ID already exists
        const existingUserByUniqueId = await this.userRepository.findByUniqueId(userData.uniqueId);
        if (existingUserByUniqueId) {
            throw new errors_1.AppError('User with this unique ID already exists', 409);
        }
        // Check if email already exists
        const existingUserByEmail = await this.userRepository.findByEmail(userData.email);
        if (existingUserByEmail) {
            throw new errors_1.AppError('User with this email already exists', 409);
        }
        const newUser = await this.userRepository.create(userData, createdBy);
        this.logInfo('User created successfully', {
            newUserId: newUser.id,
            email: newUser.email,
            uniqueId: newUser.uniqueId,
            createdBy
        });
        return newUser;
    }
    /**
     * Update user
     */
    async updateUser(id, userData) {
        this.logInfo('Updating user', { id, updates: Object.keys(userData) });
        // Check if user exists
        const existingUser = await this.userRepository.findById(id);
        if (!existingUser) {
            throw new errors_1.AppError('User not found', 404);
        }
        // Validate role if being updated
        if (userData.roleId) {
            const role = await this.roleRepository.findById(userData.roleId);
            if (!role || !role.isActive) {
                throw new errors_1.AppError('Invalid role', 400);
            }
        }
        // Check if email already exists (if email is being updated)
        if (userData.email) {
            const existingUserByEmail = await this.userRepository.findByEmail(userData.email);
            if (existingUserByEmail && existingUserByEmail.id !== id) {
                throw new errors_1.AppError('User with this email already exists', 409);
            }
        }
        const updatedUser = await this.userRepository.update(id, userData);
        this.logInfo('User updated successfully', {
            userId: id,
            updates: Object.keys(userData)
        });
        return updatedUser;
    }
    /**
     * Delete user
     */
    async deleteUser(id) {
        this.logInfo('Deleting user', { id });
        // Check if user exists
        const existingUser = await this.userRepository.findById(id);
        if (!existingUser) {
            throw new errors_1.AppError('User not found', 404);
        }
        await this.userRepository.delete(id);
        this.logInfo('User deleted successfully', { userId: id });
    }
}
exports.UserService = UserService;
