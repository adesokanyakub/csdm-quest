import '@servicenow/sdk/global'
import { CrossScopePrivilege } from '@servicenow/sdk/core'

// Runtime access the game needs on tables owned by other scopes (approved by the owner, option 1).
// Writable tables: read + create + write. Deletes go through global.CsdmQuestCleanup, never from this scope.
// Shared records and relationship types: read only. cmdb_rel_ci: read + create.

// core_company (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_core_company'], operation: 'read', status: 'allowed', targetName: 'core_company', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_core_company'], operation: 'create', status: 'allowed', targetName: 'core_company', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_core_company'], operation: 'write', status: 'allowed', targetName: 'core_company', targetScope: 'global', targetType: 'sys_db_object' })

// cmn_location (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmn_location'], operation: 'read', status: 'allowed', targetName: 'cmn_location', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmn_location'], operation: 'create', status: 'allowed', targetName: 'cmn_location', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmn_location'], operation: 'write', status: 'allowed', targetName: 'cmn_location', targetScope: 'global', targetType: 'sys_db_object' })

// cmn_building (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmn_building'], operation: 'read', status: 'allowed', targetName: 'cmn_building', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmn_building'], operation: 'create', status: 'allowed', targetName: 'cmn_building', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmn_building'], operation: 'write', status: 'allowed', targetName: 'cmn_building', targetScope: 'global', targetType: 'sys_db_object' })

// cmn_department (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmn_department'], operation: 'read', status: 'allowed', targetName: 'cmn_department', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmn_department'], operation: 'create', status: 'allowed', targetName: 'cmn_department', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmn_department'], operation: 'write', status: 'allowed', targetName: 'cmn_department', targetScope: 'global', targetType: 'sys_db_object' })

// cmn_value_stream (sn_value_stream)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmn_value_stream'], operation: 'read', status: 'allowed', targetName: 'cmn_value_stream', targetScope: 'sn_value_stream', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmn_value_stream'], operation: 'create', status: 'allowed', targetName: 'cmn_value_stream', targetScope: 'sn_value_stream', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmn_value_stream'], operation: 'write', status: 'allowed', targetName: 'cmn_value_stream', targetScope: 'sn_value_stream', targetType: 'sys_db_object' })

// sn_align_core_product_idea (sn_align_core)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sn_align_core_product_idea'], operation: 'read', status: 'allowed', targetName: 'sn_align_core_product_idea', targetScope: 'sn_align_core', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_sn_align_core_product_idea'], operation: 'create', status: 'allowed', targetName: 'sn_align_core_product_idea', targetScope: 'sn_align_core', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_sn_align_core_product_idea'], operation: 'write', status: 'allowed', targetName: 'sn_align_core_product_idea', targetScope: 'sn_align_core', targetType: 'sys_db_object' })

// sn_align_core_demand (sn_align_core)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sn_align_core_demand'], operation: 'read', status: 'allowed', targetName: 'sn_align_core_demand', targetScope: 'sn_align_core', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_sn_align_core_demand'], operation: 'create', status: 'allowed', targetName: 'sn_align_core_demand', targetScope: 'sn_align_core', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_sn_align_core_demand'], operation: 'write', status: 'allowed', targetName: 'sn_align_core_demand', targetScope: 'sn_align_core', targetType: 'sys_db_object' })

// sn_align_core_planning_item (sn_align_core)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sn_align_core_planning_item'], operation: 'read', status: 'allowed', targetName: 'sn_align_core_planning_item', targetScope: 'sn_align_core', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_sn_align_core_planning_item'], operation: 'create', status: 'allowed', targetName: 'sn_align_core_planning_item', targetScope: 'sn_align_core', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_sn_align_core_planning_item'], operation: 'write', status: 'allowed', targetName: 'sn_align_core_planning_item', targetScope: 'sn_align_core', targetType: 'sys_db_object' })

// sn_gf_strategy (sn_gf)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sn_gf_strategy'], operation: 'read', status: 'allowed', targetName: 'sn_gf_strategy', targetScope: 'sn_gf', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_sn_gf_strategy'], operation: 'create', status: 'allowed', targetName: 'sn_gf_strategy', targetScope: 'sn_gf', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_sn_gf_strategy'], operation: 'write', status: 'allowed', targetName: 'sn_gf_strategy', targetScope: 'sn_gf', targetType: 'sys_db_object' })

// sn_gf_goal (sn_gf)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sn_gf_goal'], operation: 'read', status: 'allowed', targetName: 'sn_gf_goal', targetScope: 'sn_gf', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_sn_gf_goal'], operation: 'create', status: 'allowed', targetName: 'sn_gf_goal', targetScope: 'sn_gf', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_sn_gf_goal'], operation: 'write', status: 'allowed', targetName: 'sn_gf_goal', targetScope: 'sn_gf', targetType: 'sys_db_object' })

// sn_gf_goal_target (sn_gf)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sn_gf_goal_target'], operation: 'read', status: 'allowed', targetName: 'sn_gf_goal_target', targetScope: 'sn_gf', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_sn_gf_goal_target'], operation: 'create', status: 'allowed', targetName: 'sn_gf_goal_target', targetScope: 'sn_gf', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_sn_gf_goal_target'], operation: 'write', status: 'allowed', targetName: 'sn_gf_goal_target', targetScope: 'sn_gf', targetType: 'sys_db_object' })

// cmdb_ci_business_process (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_business_process'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_business_process', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_business_process'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_business_process', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_business_process'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_business_process', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_business_capability (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_business_capability'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_business_capability', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_business_capability'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_business_capability', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_business_capability'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_business_capability', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_business_app (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_business_app'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_business_app', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_business_app'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_business_app', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_business_app'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_business_app', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_information_object (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_information_object'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_information_object', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_information_object'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_information_object', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_information_object'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_information_object', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_application_product_model (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_application_product_model'], operation: 'read', status: 'allowed', targetName: 'cmdb_application_product_model', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_application_product_model'], operation: 'create', status: 'allowed', targetName: 'cmdb_application_product_model', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_application_product_model'], operation: 'write', status: 'allowed', targetName: 'cmdb_application_product_model', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_hardware_product_model (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_hardware_product_model'], operation: 'read', status: 'allowed', targetName: 'cmdb_hardware_product_model', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_hardware_product_model'], operation: 'create', status: 'allowed', targetName: 'cmdb_hardware_product_model', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_hardware_product_model'], operation: 'write', status: 'allowed', targetName: 'cmdb_hardware_product_model', targetScope: 'global', targetType: 'sys_db_object' })

// ast_contract (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_ast_contract'], operation: 'read', status: 'allowed', targetName: 'ast_contract', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_ast_contract'], operation: 'create', status: 'allowed', targetName: 'ast_contract', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_ast_contract'], operation: 'write', status: 'allowed', targetName: 'ast_contract', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_sdlc_component (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_sdlc_component'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_sdlc_component', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_sdlc_component'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_sdlc_component', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_sdlc_component'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_sdlc_component', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_service_discovered (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_service_discovered'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_service_discovered', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_service_discovered'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_service_discovered', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_service_discovered'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_service_discovered', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_operational_process_service_instance (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_operational_process_service_instance'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_operational_process_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_operational_process_service_instance'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_operational_process_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_operational_process_service_instance'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_operational_process_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_facility_service_instance (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_facility_service_instance'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_facility_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_facility_service_instance'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_facility_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_facility_service_instance'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_facility_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_data_service_instance (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_data_service_instance'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_data_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_data_service_instance'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_data_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_data_service_instance'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_data_service_instance', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_query_based_service (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_query_based_service'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_query_based_service', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_query_based_service'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_query_based_service', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_query_based_service'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_query_based_service', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_service_technical (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_service_technical'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_service_technical', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_service_technical'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_service_technical', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_service_technical'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_service_technical', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_service_business (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_service_business'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_service_business', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_service_business'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_service_business', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_service_business'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_service_business', targetScope: 'global', targetType: 'sys_db_object' })

// service_offering (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_service_offering'], operation: 'read', status: 'allowed', targetName: 'service_offering', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_service_offering'], operation: 'create', status: 'allowed', targetName: 'service_offering', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_service_offering'], operation: 'write', status: 'allowed', targetName: 'service_offering', targetScope: 'global', targetType: 'sys_db_object' })

// spm_service_portfolio (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_spm_service_portfolio'], operation: 'read', status: 'allowed', targetName: 'spm_service_portfolio', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_spm_service_portfolio'], operation: 'create', status: 'allowed', targetName: 'spm_service_portfolio', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_spm_service_portfolio'], operation: 'write', status: 'allowed', targetName: 'spm_service_portfolio', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_group (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_group'], operation: 'read', status: 'allowed', targetName: 'cmdb_group', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_group'], operation: 'create', status: 'allowed', targetName: 'cmdb_group', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_group'], operation: 'write', status: 'allowed', targetName: 'cmdb_group', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_group_contains_encoded_query (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_group_contains_encoded_query'], operation: 'read', status: 'allowed', targetName: 'cmdb_group_contains_encoded_query', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_group_contains_encoded_query'], operation: 'create', status: 'allowed', targetName: 'cmdb_group_contains_encoded_query', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_group_contains_encoded_query'], operation: 'write', status: 'allowed', targetName: 'cmdb_group_contains_encoded_query', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_aircraft (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_aircraft'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_aircraft', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_aircraft'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_aircraft', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_aircraft'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_aircraft', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_web_server (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_web_server'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_web_server', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_web_server'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_web_server', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_web_server'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_web_server', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_app_server_tomcat (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_app_server_tomcat'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_app_server_tomcat', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_app_server_tomcat'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_app_server_tomcat', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_app_server_tomcat'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_app_server_tomcat', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_db_postgresql_instance (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_db_postgresql_instance'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_db_postgresql_instance', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_db_postgresql_instance'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_db_postgresql_instance', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_db_postgresql_instance'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_db_postgresql_instance', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_linux_server (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_linux_server'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_linux_server', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_linux_server'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_linux_server', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_linux_server'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_linux_server', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_endpoint_http (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_endpoint_http'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_endpoint_http', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_endpoint_http'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_endpoint_http', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_endpoint_http'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_endpoint_http', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_api (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_api'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_api', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_api'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_api', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_api'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_api', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_appl (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_appl'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_appl', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_appl'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_appl', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_appl'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_appl', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_appl_ai_application (sn_cmdb_foundation)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_appl_ai_application'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_appl_ai_application', targetScope: 'sn_cmdb_foundation', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_appl_ai_application'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_appl_ai_application', targetScope: 'sn_cmdb_foundation', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_appl_ai_application'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_appl_ai_application', targetScope: 'sn_cmdb_foundation', targetType: 'sys_db_object' })

// cmdb_ci_function_ai (sn_cmdb_foundation)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_function_ai'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_function_ai', targetScope: 'sn_cmdb_foundation', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_function_ai'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_function_ai', targetScope: 'sn_cmdb_foundation', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_function_ai'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_function_ai', targetScope: 'sn_cmdb_foundation', targetType: 'sys_db_object' })

// cmdb_ci_hvac (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_hvac'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_hvac', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_hvac'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_hvac', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_hvac'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_hvac', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_power_eq (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_power_eq'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_power_eq', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_power_eq'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_power_eq', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_power_eq'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_power_eq', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_ci_iot (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_iot'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_iot', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_iot'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_iot', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_iot'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_iot', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_service_industry_equipment (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_service_industry_equipment'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_service_industry_equipment', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_service_industry_equipment'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_service_industry_equipment', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_service_industry_equipment'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_service_industry_equipment', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_med_diagnostic_imaging (sn_cmdb_ci_class)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_med_diagnostic_imaging'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_med_diagnostic_imaging', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_med_diagnostic_imaging'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_med_diagnostic_imaging', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_med_diagnostic_imaging'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_med_diagnostic_imaging', targetScope: 'sn_cmdb_ci_class', targetType: 'sys_db_object' })

// cmdb_ci_storage_device (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_ci_storage_device'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_storage_device', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_ci_storage_device'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_storage_device', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_cmdb_ci_storage_device'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_storage_device', targetScope: 'global', targetType: 'sys_db_object' })

// service_subscribe_sys_user_grp (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_service_subscribe_sys_user_grp'], operation: 'read', status: 'allowed', targetName: 'service_subscribe_sys_user_grp', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_service_subscribe_sys_user_grp'], operation: 'create', status: 'allowed', targetName: 'service_subscribe_sys_user_grp', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_service_subscribe_sys_user_grp'], operation: 'write', status: 'allowed', targetName: 'service_subscribe_sys_user_grp', targetScope: 'global', targetType: 'sys_db_object' })

// sa_m2m_service_entry_point (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sa_m2m_service_entry_point'], operation: 'read', status: 'allowed', targetName: 'sa_m2m_service_entry_point', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_sa_m2m_service_entry_point'], operation: 'create', status: 'allowed', targetName: 'sa_m2m_service_entry_point', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_write_sa_m2m_service_entry_point'], operation: 'write', status: 'allowed', targetName: 'sa_m2m_service_entry_point', targetScope: 'global', targetType: 'sys_db_object' })

// sys_user_group (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sys_user_group'], operation: 'read', status: 'allowed', targetName: 'sys_user_group', targetScope: 'global', targetType: 'sys_db_object' })

// sc_catalog (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sc_catalog'], operation: 'read', status: 'allowed', targetName: 'sc_catalog', targetScope: 'global', targetType: 'sys_db_object' })

// sc_cat_item (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_sc_cat_item'], operation: 'read', status: 'allowed', targetName: 'sc_cat_item', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_rel_type (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_rel_type'], operation: 'read', status: 'allowed', targetName: 'cmdb_rel_type', targetScope: 'global', targetType: 'sys_db_object' })

// cmdb_rel_ci (global)
CrossScopePrivilege({ $id: Now.ID['xsp_read_cmdb_rel_ci'], operation: 'read', status: 'allowed', targetName: 'cmdb_rel_ci', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_create_cmdb_rel_ci'], operation: 'create', status: 'allowed', targetName: 'cmdb_rel_ci', targetScope: 'global', targetType: 'sys_db_object' })

// apm_application_category (sn_apm): read only, to find the baseline category "Service Delivery" by name.
CrossScopePrivilege({ $id: Now.ID['xsp_read_apm_application_category'], operation: 'read', status: 'allowed', targetName: 'apm_application_category', targetScope: 'sn_apm', targetType: 'sys_db_object' })
