"use strict";
/**
 * Service Container (Dependency Injection)
 * PRIMARY USED IN PMT DASHBOARD - Simple dependency injection container
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoleRepository = exports.getUserRepository = exports.getJWTService = exports.getRoleService = exports.getUserService = exports.getAuthService = exports.getMasterPollingStationDynamicController = exports.getMasterPollingStationDynamicRepository = exports.getMasterPollingStationDynamicService = exports.getTeamRegistrationController = exports.getTeamRegistrationRepository = exports.getTeamRegistrationService = exports.getMasterACIndexController = exports.getMasterACIndexRepository = exports.getMasterACIndexService = exports.getGPSMapController = exports.getGPSMapRepository = exports.getGPSMapService = exports.getMasterPollingStationController = exports.getMasterPollingStationRepository = exports.getMasterPollingStationService = exports.getMasterACCasteController = exports.getMasterACCasteRepository = exports.getMasterACCasteService = exports.getMasterACController = exports.getMasterACRepository = exports.getMasterACService = exports.getInterviewDetailController = exports.getInterviewDetailRepository = exports.getInterviewDetailService = exports.getAnalyticsRepository = exports.getAnalyticsService = exports.container = exports.ServiceContainer = void 0;
const analytics_service_1 = require("../services/analytics.service");
const analytics_repository_1 = require("../repositories/analytics.repository");
const auth_service_1 = require("../services/auth.service");
const user_service_1 = require("../services/user.service");
const role_service_1 = require("../services/role.service");
const jwt_service_1 = require("../services/jwt.service");
const user_repository_1 = require("../repositories/user.repository");
const role_repository_1 = require("../repositories/role.repository");
const interview_detail_service_1 = require("../services/interview-detail.service");
const interview_detail_repository_1 = require("../repositories/interview-detail.repository");
const interview_detail_controller_1 = require("../controllers/analytics/interview-detail.controller");
const master_ac_service_1 = require("../services/master-ac.service");
const master_ac_repository_1 = require("../repositories/master-ac.repository");
const master_ac_controller_1 = require("../controllers/analytics/master-ac.controller");
const master_ac_caste_service_1 = require("../services/master-ac-caste.service");
const master_ac_caste_repository_1 = require("../repositories/master-ac-caste.repository");
const master_ac_caste_controller_1 = require("../controllers/analytics/master-ac-caste.controller");
const master_polling_station_service_1 = require("../services/master-polling-station.service");
const master_polling_station_repository_1 = require("../repositories/master-polling-station.repository");
const master_polling_station_controller_1 = require("../controllers/analytics/master-polling-station.controller");
const gps_map_service_1 = require("../services/gps-map.service");
const gps_map_repository_1 = require("../repositories/gps-map.repository");
const gps_map_controller_1 = require("../controllers/analytics/gps-map.controller");
const master_ac_index_service_1 = require("../services/master-ac-index.service");
const master_ac_index_repository_1 = require("../repositories/master-ac-index.repository");
const master_ac_index_controller_1 = require("../controllers/analytics/master-ac-index.controller");
// Team Registration imports
const team_registration_service_1 = require("../services/team-registration.service");
const team_registration_repository_1 = require("../repositories/team-registration.repository");
const team_registration_controller_1 = require("../controllers/analytics/team-registration.controller");
// Master Polling Station Dynamic imports
const master_polling_station_dynamic_service_1 = require("../services/master-polling-station-dynamic.service");
const master_polling_station_dynamic_repository_1 = require("../repositories/master-polling-station-dynamic.repository");
const master_polling_station_dynamic_controller_1 = require("../controllers/analytics/master-polling-station-dynamic.controller");
/**
 * Simple service container for dependency injection
 */
class ServiceContainer {
    services = new Map();
    singletons = new Map();
    /**
     * Register a service as a singleton
     */
    registerSingleton(name, factory) {
        this.services.set(name, { factory, singleton: true });
    }
    /**
     * Register a service as a transient (new instance each time)
     */
    registerTransient(name, factory) {
        this.services.set(name, { factory, singleton: false });
    }
    /**
     * Get a service instance
     */
    get(name) {
        const service = this.services.get(name);
        if (!service) {
            throw new Error(`Service '${name}' not registered`);
        }
        if (service.singleton) {
            if (!this.singletons.has(name)) {
                this.singletons.set(name, service.factory());
            }
            return this.singletons.get(name);
        }
        else {
            return service.factory();
        }
    }
    /**
     * Check if a service is registered
     */
    has(name) {
        return this.services.has(name);
    }
    /**
     * Clear all services (useful for testing)
     */
    clear() {
        this.services.clear();
        this.singletons.clear();
    }
}
exports.ServiceContainer = ServiceContainer;
// Create and configure the global service container
exports.container = new ServiceContainer();
// Register services
exports.container.registerSingleton('AnalyticsRepository', () => new analytics_repository_1.AnalyticsRepository());
exports.container.registerSingleton('AnalyticsService', () => new analytics_service_1.AnalyticsService());
// Interview Detail Services
exports.container.registerSingleton('InterviewDetailRepository', () => new interview_detail_repository_1.InterviewDetailRepository());
exports.container.registerSingleton('InterviewDetailService', () => new interview_detail_service_1.InterviewDetailService(exports.container.get('InterviewDetailRepository')));
exports.container.registerSingleton('InterviewDetailController', () => new interview_detail_controller_1.InterviewDetailController());
// Master AC Services
exports.container.registerSingleton('MasterACRepository', () => new master_ac_repository_1.MasterACRepository());
exports.container.registerSingleton('MasterACService', () => new master_ac_service_1.MasterACService());
exports.container.registerSingleton('MasterACController', () => new master_ac_controller_1.MasterACController());
// Master AC Caste Services
exports.container.registerSingleton('MasterACCasteRepository', () => new master_ac_caste_repository_1.MasterACCasteRepository());
exports.container.registerSingleton('MasterACCasteService', () => new master_ac_caste_service_1.MasterACCasteService(exports.container.get('MasterACCasteRepository')));
exports.container.registerSingleton('MasterACCasteController', () => new master_ac_caste_controller_1.MasterACCasteController());
// Master Polling Station Services
exports.container.registerSingleton('MasterPollingStationRepository', () => new master_polling_station_repository_1.MasterPollingStationRepository());
exports.container.registerSingleton('MasterPollingStationService', () => new master_polling_station_service_1.MasterPollingStationService(exports.container.get('MasterPollingStationRepository')));
exports.container.registerSingleton('MasterPollingStationController', () => new master_polling_station_controller_1.MasterPollingStationController());
// GPS Map Services
exports.container.registerSingleton('GPSMapRepository', () => new gps_map_repository_1.GPSMapRepository());
exports.container.registerSingleton('GPSMapService', () => new gps_map_service_1.GPSMapService(exports.container.get('GPSMapRepository')));
exports.container.registerSingleton('GPSMapController', () => new gps_map_controller_1.GPSMapController());
// Master AC Index Services
exports.container.registerSingleton('MasterACIndexRepository', () => new master_ac_index_repository_1.MasterACIndexRepository());
exports.container.registerSingleton('MasterACIndexService', () => new master_ac_index_service_1.MasterACIndexService(exports.container.get('MasterACIndexRepository')));
exports.container.registerSingleton('MasterACIndexController', () => new master_ac_index_controller_1.MasterACIndexController(exports.container.get('MasterACIndexService')));
// Team Registration Services
exports.container.registerSingleton('TeamRegistrationRepository', () => new team_registration_repository_1.TeamRegistrationRepository());
exports.container.registerSingleton('TeamRegistrationService', () => new team_registration_service_1.TeamRegistrationService(exports.container.get('TeamRegistrationRepository')));
exports.container.registerSingleton('TeamRegistrationController', () => new team_registration_controller_1.TeamRegistrationController(exports.container.get('TeamRegistrationService')));
// Master Polling Station Dynamic Services
exports.container.registerSingleton('MasterPollingStationDynamicRepository', () => new master_polling_station_dynamic_repository_1.MasterPollingStationDynamicRepository());
exports.container.registerSingleton('MasterPollingStationDynamicService', () => new master_polling_station_dynamic_service_1.MasterPollingStationDynamicService(exports.container.get('MasterPollingStationDynamicRepository')));
exports.container.registerSingleton('MasterPollingStationDynamicController', () => new master_polling_station_dynamic_controller_1.MasterPollingStationDynamicController(exports.container.get('MasterPollingStationDynamicService')));
// Auth and User Management Services
exports.container.registerSingleton('JWTService', () => new jwt_service_1.JWTService());
exports.container.registerSingleton('UserRepository', () => new user_repository_1.UserRepository());
exports.container.registerSingleton('RoleRepository', () => new role_repository_1.RoleRepository());
exports.container.registerSingleton('AuthService', () => new auth_service_1.AuthService());
exports.container.registerSingleton('UserService', () => new user_service_1.UserService());
exports.container.registerSingleton('RoleService', () => new role_service_1.RoleService());
// Export convenience methods
const getAnalyticsService = () => exports.container.get('AnalyticsService');
exports.getAnalyticsService = getAnalyticsService;
const getAnalyticsRepository = () => exports.container.get('AnalyticsRepository');
exports.getAnalyticsRepository = getAnalyticsRepository;
const getInterviewDetailService = () => exports.container.get('InterviewDetailService');
exports.getInterviewDetailService = getInterviewDetailService;
const getInterviewDetailRepository = () => exports.container.get('InterviewDetailRepository');
exports.getInterviewDetailRepository = getInterviewDetailRepository;
const getInterviewDetailController = () => exports.container.get('InterviewDetailController');
exports.getInterviewDetailController = getInterviewDetailController;
const getMasterACService = () => exports.container.get('MasterACService');
exports.getMasterACService = getMasterACService;
const getMasterACRepository = () => exports.container.get('MasterACRepository');
exports.getMasterACRepository = getMasterACRepository;
const getMasterACController = () => exports.container.get('MasterACController');
exports.getMasterACController = getMasterACController;
const getMasterACCasteService = () => exports.container.get('MasterACCasteService');
exports.getMasterACCasteService = getMasterACCasteService;
const getMasterACCasteRepository = () => exports.container.get('MasterACCasteRepository');
exports.getMasterACCasteRepository = getMasterACCasteRepository;
const getMasterACCasteController = () => exports.container.get('MasterACCasteController');
exports.getMasterACCasteController = getMasterACCasteController;
const getMasterPollingStationService = () => exports.container.get('MasterPollingStationService');
exports.getMasterPollingStationService = getMasterPollingStationService;
const getMasterPollingStationRepository = () => exports.container.get('MasterPollingStationRepository');
exports.getMasterPollingStationRepository = getMasterPollingStationRepository;
const getMasterPollingStationController = () => exports.container.get('MasterPollingStationController');
exports.getMasterPollingStationController = getMasterPollingStationController;
const getGPSMapService = () => exports.container.get('GPSMapService');
exports.getGPSMapService = getGPSMapService;
const getGPSMapRepository = () => exports.container.get('GPSMapRepository');
exports.getGPSMapRepository = getGPSMapRepository;
const getGPSMapController = () => exports.container.get('GPSMapController');
exports.getGPSMapController = getGPSMapController;
const getMasterACIndexService = () => exports.container.get('MasterACIndexService');
exports.getMasterACIndexService = getMasterACIndexService;
const getMasterACIndexRepository = () => exports.container.get('MasterACIndexRepository');
exports.getMasterACIndexRepository = getMasterACIndexRepository;
const getMasterACIndexController = () => exports.container.get('MasterACIndexController');
exports.getMasterACIndexController = getMasterACIndexController;
const getTeamRegistrationService = () => exports.container.get('TeamRegistrationService');
exports.getTeamRegistrationService = getTeamRegistrationService;
const getTeamRegistrationRepository = () => exports.container.get('TeamRegistrationRepository');
exports.getTeamRegistrationRepository = getTeamRegistrationRepository;
const getTeamRegistrationController = () => exports.container.get('TeamRegistrationController');
exports.getTeamRegistrationController = getTeamRegistrationController;
const getMasterPollingStationDynamicService = () => exports.container.get('MasterPollingStationDynamicService');
exports.getMasterPollingStationDynamicService = getMasterPollingStationDynamicService;
const getMasterPollingStationDynamicRepository = () => exports.container.get('MasterPollingStationDynamicRepository');
exports.getMasterPollingStationDynamicRepository = getMasterPollingStationDynamicRepository;
const getMasterPollingStationDynamicController = () => exports.container.get('MasterPollingStationDynamicController');
exports.getMasterPollingStationDynamicController = getMasterPollingStationDynamicController;
const getAuthService = () => exports.container.get('AuthService');
exports.getAuthService = getAuthService;
const getUserService = () => exports.container.get('UserService');
exports.getUserService = getUserService;
const getRoleService = () => exports.container.get('RoleService');
exports.getRoleService = getRoleService;
const getJWTService = () => exports.container.get('JWTService');
exports.getJWTService = getJWTService;
const getUserRepository = () => exports.container.get('UserRepository');
exports.getUserRepository = getUserRepository;
const getRoleRepository = () => exports.container.get('RoleRepository');
exports.getRoleRepository = getRoleRepository;
