"use strict";
/**
 * Role Service
 * Business logic layer for role management operations
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleService = void 0;
const base_service_1 = require("./base.service");
const role_repository_1 = require("../repositories/role.repository");
const errors_1 = require("../utils/errors");
class RoleService extends base_service_1.BaseService {
    roleRepository;
    constructor(roleRepository) {
        super();
        this.roleRepository = roleRepository || new role_repository_1.RoleRepository();
    }
    /**
     * Get all roles with optional filters
     */
    async getAllRoles(filters) {
        this.logInfo('Getting all roles', { filters });
        const roles = await this.roleRepository.findAll(filters);
        this.logInfo('Roles retrieved successfully', { count: roles.length });
        return roles;
    }
    /**
     * Get role by ID
     */
    async getRoleById(id) {
        try {
            this.logInfo('Getting role by ID', { id });
            const role = await this.roleRepository.findById(id);
            if (!role) {
                throw new errors_1.AppError('Role not found', 404);
            }
            this.logInfo('Role retrieved successfully', {
                roleId: role.id,
                roleName: role.name
            });
            return role;
        }
        catch (error) {
            this.handleServiceError(error, 'Get role by ID failed', { id });
        }
    }
    /**
     * Create new role
     */
    async createRole(roleData) {
        try {
            this.logInfo('Creating new role', { roleName: roleData.name });
            // Check if role name already exists
            const existingRole = await this.roleRepository.findByName(roleData.name);
            if (existingRole) {
                throw new errors_1.AppError('Role with this name already exists', 409);
            }
            const newRole = await this.roleRepository.create(roleData);
            this.logInfo('Role created successfully', {
                roleId: newRole.id,
                roleName: newRole.name
            });
            return newRole;
        }
        catch (error) {
            this.handleServiceError(error, 'Create role failed', { roleName: roleData.name });
        }
    }
    /**
     * Update role
     */
    async updateRole(id, roleData) {
        try {
            this.logInfo('Updating role', { id, updates: Object.keys(roleData) });
            // Check if role exists
            const existingRole = await this.roleRepository.findById(id);
            if (!existingRole) {
                throw new errors_1.AppError('Role not found', 404);
            }
            // Check if role name already exists (if name is being updated)
            if (roleData.name) {
                const nameExists = await this.roleRepository.findByName(roleData.name);
                if (nameExists && nameExists.id !== id) {
                    throw new errors_1.AppError('Role with this name already exists', 409);
                }
            }
            const updatedRole = await this.roleRepository.update(id, roleData);
            this.logInfo('Role updated successfully', {
                roleId: id,
                updates: Object.keys(roleData)
            });
            return updatedRole;
        }
        catch (error) {
            this.handleServiceError(error, 'Update role failed', { id, roleData });
        }
    }
    /**
     * Delete role
     */
    async deleteRole(id) {
        try {
            this.logInfo('Deleting role', { id });
            // Check if role exists
            const existingRole = await this.roleRepository.findById(id);
            if (!existingRole) {
                throw new errors_1.AppError('Role not found', 404);
            }
            // Check if role has users assigned
            const userCount = await this.roleRepository.getUserCount(id);
            if (userCount > 0) {
                throw new errors_1.AppError('Cannot delete role with assigned users', 400);
            }
            await this.roleRepository.delete(id);
            this.logInfo('Role deleted successfully', { roleId: id });
        }
        catch (error) {
            this.handleServiceError(error, 'Delete role failed', { id });
        }
    }
}
exports.RoleService = RoleService;
