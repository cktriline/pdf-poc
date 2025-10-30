"use strict";
/**
 * Role Management Controller - Refactored with Enterprise Architecture
 * Handles role CRUD operations and role-based access control
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteRole = exports.updateRole = exports.createRole = exports.getRoleById = exports.getAllRoles = exports.roleManagementController = exports.RoleManagementController = void 0;
const response_1 = require("../utils/response");
const messages_1 = require("../constants/messages");
const service_container_1 = require("../container/service-container");
/**
 * Role Management Controller with proper enterprise architecture
 */
class RoleManagementController {
    roleService;
    constructor(roleService) {
        this.roleService = roleService || (0, service_container_1.getRoleService)();
    }
    /**
     * @swagger
     * /api/roles:
     *   get:
     *     summary: Get all roles
     *     tags: [Role Management]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: query
     *         name: isActive
     *         schema:
     *           type: boolean
     *         description: Filter by active status
     *     responses:
     *       200:
     *         description: Roles retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                 data:
     *                   type: array
     *                   items:
     *                     $ref: '#/components/schemas/Role'
     *                 message:
     *                   type: string
     *                 timestamp:
     *                   type: string
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getAllRoles = async (req, res, next) => {
        try {
            const { isActive } = req.query;
            const filters = {
                isActive: isActive !== undefined ? isActive === 'true' : undefined
            };
            const roles = await this.roleService.getAllRoles(filters);
            return response_1.ResponseHelper.success(res, roles, messages_1.MessageHelper.getSuccess('ROLE', 'LIST_RETRIEVED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/roles/{id}:
     *   get:
     *     summary: Get role by ID
     *     tags: [Role Management]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Role ID
     *     responses:
     *       200:
     *         description: Role retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                 data:
     *                   $ref: '#/components/schemas/Role'
     *                 message:
     *                   type: string
     *                 timestamp:
     *                   type: string
     *       404:
     *         description: Role not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getRoleById = async (req, res, next) => {
        try {
            const { id } = req.params;
            const role = await this.roleService.getRoleById(Number(id));
            return response_1.ResponseHelper.success(res, role, messages_1.MessageHelper.getSuccess('ROLE', 'RETRIEVED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/roles:
     *   post:
     *     summary: Create new role
     *     tags: [Role Management]
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/CreateRoleInput'
     *     responses:
     *       201:
     *         description: Role created successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                 data:
     *                   $ref: '#/components/schemas/Role'
     *                 message:
     *                   type: string
     *                 timestamp:
     *                   type: string
     *       400:
     *         description: Validation error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       403:
     *         description: Insufficient permissions
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    createRole = async (req, res, next) => {
        try {
            // Check if user has permission to create roles (Super Admin, Portal Admin, or Admin)
            const allowedRoles = ['super_admin', 'portal_admin', 'admin'];
            if (!req.user || !allowedRoles.includes(req.user.role?.name || '')) {
                return response_1.ResponseHelper.forbidden(res, messages_1.MessageHelper.getError('ROLE', 'INSUFFICIENT_PERMISSIONS'));
            }
            const newRole = await this.roleService.createRole(req.body);
            return response_1.ResponseHelper.created(res, newRole, messages_1.MessageHelper.getSuccess('ROLE', 'CREATED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/roles/{id}:
     *   put:
     *     summary: Update role
     *     tags: [Role Management]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Role ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/UpdateRoleInput'
     *     responses:
     *       200:
     *         description: Role updated successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                 data:
     *                   $ref: '#/components/schemas/Role'
     *                 message:
     *                   type: string
     *                 timestamp:
     *                   type: string
     *       400:
     *         description: Validation error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Role not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       403:
     *         description: Insufficient permissions
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    updateRole = async (req, res, next) => {
        try {
            // Check if user has permission to update roles (Super Admin, Portal Admin, or Admin)
            const allowedRoles = ['super_admin', 'portal_admin', 'admin'];
            if (!req.user || !allowedRoles.includes(req.user.role?.name || '')) {
                return response_1.ResponseHelper.forbidden(res, messages_1.MessageHelper.getError('ROLE', 'INSUFFICIENT_PERMISSIONS'));
            }
            const { id } = req.params;
            const updatedRole = await this.roleService.updateRole(Number(id), req.body);
            return response_1.ResponseHelper.success(res, updatedRole, messages_1.MessageHelper.getSuccess('ROLE', 'UPDATED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/roles/{id}:
     *   delete:
     *     summary: Delete role
     *     tags: [Role Management]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Role ID
     *     responses:
     *       200:
     *         description: Role deleted successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                 message:
     *                   type: string
     *                 timestamp:
     *                   type: string
     *       400:
     *         description: Cannot delete role with users
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Role not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       403:
     *         description: Insufficient permissions
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    deleteRole = async (req, res, next) => {
        try {
            // Check if user has permission to delete roles (Super Admin, Portal Admin, or Admin)
            const allowedRoles = ['super_admin', 'portal_admin', 'admin'];
            if (!req.user || !allowedRoles.includes(req.user.role?.name || '')) {
                return response_1.ResponseHelper.forbidden(res, messages_1.MessageHelper.getError('ROLE', 'INSUFFICIENT_PERMISSIONS'));
            }
            const { id } = req.params;
            await this.roleService.deleteRole(Number(id));
            return response_1.ResponseHelper.success(res, null, messages_1.MessageHelper.getSuccess('ROLE', 'DELETED'));
        }
        catch (error) {
            next(error);
        }
    };
}
exports.RoleManagementController = RoleManagementController;
// Export singleton instance
exports.roleManagementController = new RoleManagementController();
// Export individual methods for backward compatibility
exports.getAllRoles = exports.roleManagementController.getAllRoles;
exports.getRoleById = exports.roleManagementController.getRoleById;
exports.createRole = exports.roleManagementController.createRole;
exports.updateRole = exports.roleManagementController.updateRole;
exports.deleteRole = exports.roleManagementController.deleteRole;
