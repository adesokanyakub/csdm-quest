import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_session_read_player: {
                        table: 'sys_security_acl'
                        id: '25f4c1c66a814fa9af67d3914abafe47'
                    }
                    'aiux-acl|experience:csdm-quest|read|csdmquest-admin': {
                        table: 'sys_security_acl'
                        id: '9ad169a1dc6548929b45b9dd0e81ca95'
                    }
                    'aiux-acl|experience:csdm-quest|read|csdmquest-player': {
                        table: 'sys_security_acl'
                        id: 'bdcaa57af326451f91aabaccd65223a0'
                    }
                    'aiux-acl|x-1925408-csdmgame-game|read|csdmquest-game-player': {
                        table: 'sys_security_acl'
                        id: '2819055301df44cda6de3b74a9494cad'
                    }
                    'aiux-color-swatch|csdm-quest': {
                        table: 'sys_aix_color_swatch'
                        id: '04f614b748ff5c9921a53e66bbb3ac71'
                    }
                    'aiux-experience-page-rel|x-1925408-csdmgame-home-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: 'a237fd8808be5637301457bdd0c327ef'
                    }
                    'aiux-experience-prop|appHeadCss': {
                        table: 'sys_aix_experience_properties'
                        id: 'dcd0816192692bb31636e5cf0c14c846'
                    }
                    'aiux-experience-prop|appPlatform': {
                        table: 'sys_aix_experience_properties'
                        id: 'd484c3b40598799868ba1b832038c065'
                    }
                    'aiux-experience-prop|appTailwindCss': {
                        table: 'sys_aix_experience_properties'
                        id: '2ee520c3eb562ed44e10646e139fcf4b'
                    }
                    'aiux-experience|csdm-quest': {
                        table: 'sys_aix_experience'
                        id: 'eb67b5899bace54e5ba7fb9978b95e68'
                    }
                    'aiux-layout-widget|lifecycle': {
                        table: 'sys_aix_widget'
                        id: 'ae5a244cae9e102f237c5e8144fe4e4a'
                    }
                    'aiux-page-widget|x-1925408-csdmgame-home-page': {
                        table: 'sys_aix_widget'
                        id: '30b414a3f2faea0fa7f95bc88305fcdd'
                    }
                    'aiux-page|x-1925408-csdmgame-home-page': {
                        table: 'sys_aix_page'
                        id: '12ab0dc13d4109e4dd0d9d4fa6307784'
                    }
                    'aiux-project|x_1925408_csdmgame_csdm_quest': {
                        table: 'sys_aix_project'
                        id: 'c2cd0a68e40dbe9cfc0a674f663c0e1b'
                    }
                    'aiux-theme|csdm-quest': {
                        table: 'sys_aix_theme'
                        id: '20f52724ddc63a9e6fba91b2979f7a17'
                    }
                    'aiux-widget|x-1925408-csdmgame-game': {
                        table: 'sys_aix_widget'
                        id: '2ed61a301478a051914574504c2d2335'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '19fde91edba14f79a354d676fd3a26ad'
                    }
                    csdmquest_daily_cleanup: {
                        table: 'sysauto_script'
                        id: 'a3040ae67a8d48a8a309781947dc4740'
                    }
                    CsdmQuestApi: {
                        table: 'sys_script_include'
                        id: 'b7b7ff54097841dc8ba4ab72848b29c8'
                    }
                    CsdmQuestAviation: {
                        table: 'sys_script_include'
                        id: 'eb89d6f09b2343a79b2b38d5663cb99c'
                    }
                    menu_csdmquest: {
                        table: 'sys_app_application'
                        id: '488962944d824e85a6cdedb884a6348d'
                    }
                    module_csdmquest_play: {
                        table: 'sys_app_module'
                        id: '0e2b9a021ee14c28adc980f8ea8d5c00'
                    }
                    module_csdmquest_sessions: {
                        table: 'sys_app_module'
                        id: '0d2f316347a2494da29e8f4e9485680c'
                    }
                    novarevo_book_yeg_abv: {
                        table: 'sc_cat_item'
                        id: '97a08203c51047fc8f463a4cd9185213'
                    }
                    novarevo_book_yqb_acc: {
                        table: 'sc_cat_item'
                        id: '77cdd8b351c642929b9963c7b26df9de'
                    }
                    novarevo_book_yyz_los: {
                        table: 'sc_cat_item'
                        id: '3210ad4d42ab49c28a400a5313fdaffe'
                    }
                    novarevo_booking_catalog: {
                        table: 'sc_catalog'
                        id: 'aa0fe2a6666a46d085cf8b81dcf32d7a'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '1e30ed59ef3e4ebe899dfa41cb205729'
                    }
                    prop_game_domain: {
                        table: 'sys_properties'
                        id: '29075f12e44f46a0add411a24deaf38a'
                    }
                    rel_type_operationalizes: {
                        table: 'cmdb_rel_type'
                        id: '0489dbc85abf4ff9b9c57eddbe3cb3b7'
                    }
                    'sys-analytics-app|csdm-quest': {
                        table: 'sys_analytics_app'
                        id: '2462245231fe51dc19e79b70f9b7a788'
                    }
                    xsp_create_ast_contract: {
                        table: 'sys_scope_privilege'
                        id: 'bcc3268db9ab4c809986e7f50a9c6fb1'
                    }
                    xsp_create_cmdb_application_product_model: {
                        table: 'sys_scope_privilege'
                        id: '29bd0afc9035455c9a1e0695111d44cb'
                    }
                    xsp_create_cmdb_ci_aircraft: {
                        table: 'sys_scope_privilege'
                        id: '8b6c4299ea7a467c862981ea554e4df0'
                    }
                    xsp_create_cmdb_ci_api: {
                        table: 'sys_scope_privilege'
                        id: 'e9b06dd61faa4dd9adaf903f960282ad'
                    }
                    xsp_create_cmdb_ci_app_server_tomcat: {
                        table: 'sys_scope_privilege'
                        id: '9472f402587e4089bf7f384c538cc528'
                    }
                    xsp_create_cmdb_ci_appl: {
                        table: 'sys_scope_privilege'
                        id: '823fdb050fb942c5bd63363964847bd1'
                    }
                    xsp_create_cmdb_ci_appl_ai_application: {
                        table: 'sys_scope_privilege'
                        id: '21f4cc3e535b4e15875e0ff7f9a21235'
                    }
                    xsp_create_cmdb_ci_business_app: {
                        table: 'sys_scope_privilege'
                        id: '6f30c541c3344f62b6f7bb69e0b1977a'
                    }
                    xsp_create_cmdb_ci_business_capability: {
                        table: 'sys_scope_privilege'
                        id: 'bde96c6778624edab708776d17227035'
                    }
                    xsp_create_cmdb_ci_business_process: {
                        table: 'sys_scope_privilege'
                        id: '17652fba15a14cf089251158e15efd83'
                    }
                    xsp_create_cmdb_ci_data_service_instance: {
                        table: 'sys_scope_privilege'
                        id: '6da30fcdd43f4ae0b174253c3f827af4'
                    }
                    xsp_create_cmdb_ci_db_postgresql_instance: {
                        table: 'sys_scope_privilege'
                        id: '8c1a2290fcfe4229adb2b3ded30bcc18'
                    }
                    xsp_create_cmdb_ci_endpoint_http: {
                        table: 'sys_scope_privilege'
                        id: '31dfe8829afe4e73bc4270c5c0261d36'
                    }
                    xsp_create_cmdb_ci_facility_service_instance: {
                        table: 'sys_scope_privilege'
                        id: 'de0036a952754be1bf4a189a60b74d02'
                    }
                    xsp_create_cmdb_ci_function_ai: {
                        table: 'sys_scope_privilege'
                        id: '8d8d11f826f84bb2bc4e2fb1743a3cd9'
                    }
                    xsp_create_cmdb_ci_hvac: {
                        table: 'sys_scope_privilege'
                        id: '93fb49e3a5cf4991b693311d71c21942'
                    }
                    xsp_create_cmdb_ci_information_object: {
                        table: 'sys_scope_privilege'
                        id: '921750ceb5ee40bdb61e1d811bfdbdd5'
                    }
                    xsp_create_cmdb_ci_iot: {
                        table: 'sys_scope_privilege'
                        id: 'dfdbef43e2db49ab8d5348541dc72c10'
                    }
                    xsp_create_cmdb_ci_linux_server: {
                        table: 'sys_scope_privilege'
                        id: '982ad0c928bb4f0aa83ed761795610d6'
                    }
                    xsp_create_cmdb_ci_med_diagnostic_imaging: {
                        table: 'sys_scope_privilege'
                        id: '5dca7fc1f32b48aa9cf030ab0407e852'
                    }
                    xsp_create_cmdb_ci_operational_process_service_instance: {
                        table: 'sys_scope_privilege'
                        id: '504d07dc73eb402aba1ffb73e9b263a7'
                    }
                    xsp_create_cmdb_ci_power_eq: {
                        table: 'sys_scope_privilege'
                        id: 'eaf479d28ea04d57998461e85fae614b'
                    }
                    xsp_create_cmdb_ci_query_based_service: {
                        table: 'sys_scope_privilege'
                        id: '7cd8770eab4246aeb4194b344eefe433'
                    }
                    xsp_create_cmdb_ci_sdlc_component: {
                        table: 'sys_scope_privilege'
                        id: 'cda62fdb880744e7b978e638043600de'
                    }
                    xsp_create_cmdb_ci_service_business: {
                        table: 'sys_scope_privilege'
                        id: 'd5308aa7265a4469ac69b37508cb5df2'
                    }
                    xsp_create_cmdb_ci_service_discovered: {
                        table: 'sys_scope_privilege'
                        id: '015248f5af124bf38d65a976b927c141'
                    }
                    xsp_create_cmdb_ci_service_industry_equipment: {
                        table: 'sys_scope_privilege'
                        id: '2b08a56c2b1e4f599cc2228f1dc2b4a4'
                    }
                    xsp_create_cmdb_ci_service_technical: {
                        table: 'sys_scope_privilege'
                        id: 'e1d8e7434360459891ed6253e5a76b5c'
                    }
                    xsp_create_cmdb_ci_storage_device: {
                        table: 'sys_scope_privilege'
                        id: '3700a29d86504522a81a77b55859be7b'
                    }
                    xsp_create_cmdb_ci_web_server: {
                        table: 'sys_scope_privilege'
                        id: '2daf6f6f502d48cfba6160a35699d984'
                    }
                    xsp_create_cmdb_group: {
                        table: 'sys_scope_privilege'
                        id: 'cc9bf653ebb84b6d88a0a0057a986c16'
                    }
                    xsp_create_cmdb_group_contains_encoded_query: {
                        table: 'sys_scope_privilege'
                        id: '88c93600cf424e1d80d9644d47e59f87'
                    }
                    xsp_create_cmdb_hardware_product_model: {
                        table: 'sys_scope_privilege'
                        id: '65642ae3d725490daad6c87f4470d371'
                    }
                    xsp_create_cmdb_rel_ci: {
                        table: 'sys_scope_privilege'
                        id: '66628fa0349c4d8f8252f32326374369'
                    }
                    xsp_create_cmn_building: {
                        table: 'sys_scope_privilege'
                        id: '39ed9e7636f84d9585454404263863b6'
                    }
                    xsp_create_cmn_department: {
                        table: 'sys_scope_privilege'
                        id: 'a357d81f40b848259d7875232b803610'
                    }
                    xsp_create_cmn_location: {
                        table: 'sys_scope_privilege'
                        id: 'd71dc61bb5e0483c931ed427636d932f'
                    }
                    xsp_create_cmn_value_stream: {
                        table: 'sys_scope_privilege'
                        id: '8872d84e447249e596c1654a21665c17'
                    }
                    xsp_create_core_company: {
                        table: 'sys_scope_privilege'
                        id: '8468a485da5141dda55c8ae7a4058933'
                    }
                    xsp_create_sa_m2m_service_entry_point: {
                        table: 'sys_scope_privilege'
                        id: 'fd5a5949800d4a4eaa1a92a39cb73c85'
                    }
                    xsp_create_service_offering: {
                        table: 'sys_scope_privilege'
                        id: '7c6e272cf1304196b27993de156c38dd'
                    }
                    xsp_create_service_subscribe_sys_user_grp: {
                        table: 'sys_scope_privilege'
                        id: '9574bb3b03374065b2f9beac511c1591'
                    }
                    xsp_create_sn_align_core_demand: {
                        table: 'sys_scope_privilege'
                        id: '81826be71220406c8e6b64656e2b7794'
                    }
                    xsp_create_sn_align_core_planning_item: {
                        table: 'sys_scope_privilege'
                        id: '9fb3e25e157e444bb09709e96f006ac7'
                    }
                    xsp_create_sn_align_core_product_idea: {
                        table: 'sys_scope_privilege'
                        id: '50fdcd25b9654c4b86bb3dbc2e70ee85'
                    }
                    xsp_create_sn_gf_goal: {
                        table: 'sys_scope_privilege'
                        id: '575b86bff0b64436b6b2da84db03e0af'
                    }
                    xsp_create_sn_gf_goal_target: {
                        table: 'sys_scope_privilege'
                        id: '55a8c36764854c1697b28e9a90557f04'
                    }
                    xsp_create_sn_gf_strategy: {
                        table: 'sys_scope_privilege'
                        id: 'bc70a3c3107c4d43bff512fca275b50a'
                    }
                    xsp_create_spm_service_portfolio: {
                        table: 'sys_scope_privilege'
                        id: 'a6e99a03f24f425284197fc801386cdb'
                    }
                    xsp_exec_csdmquestcleanup: {
                        table: 'sys_scope_privilege'
                        id: '54ba759cc45d41dd952bf26422683c67'
                    }
                    xsp_exec_glide_api_properties: {
                        table: 'sys_scope_privilege'
                        id: 'abdf2d1892ae487d9bb55723d87e1266'
                    }
                    xsp_exec_gliderecord_deleterecord: {
                        table: 'sys_scope_privilege'
                        id: '45331272aa1c4a97a68fb644337d0154'
                    }
                    xsp_exec_gliderecord_insert: {
                        table: 'sys_scope_privilege'
                        id: 'b8929189f5e04ac2a0089baa3af92edd'
                    }
                    xsp_exec_gliderecord_setvalue: {
                        table: 'sys_scope_privilege'
                        id: 'af0c17daf4e542f299f9d8a55e0dc90d'
                    }
                    xsp_exec_gliderecord_update: {
                        table: 'sys_scope_privilege'
                        id: 'd5dc30acec5548e996b4e43d1ec8f93a'
                    }
                    xsp_exec_glidetablehierarchy_gettables: {
                        table: 'sys_scope_privilege'
                        id: '2c8c12fd10144c5dbf8ca727f22ab32b'
                    }
                    xsp_read_apm_application_category: {
                        table: 'sys_scope_privilege'
                        id: '39aeade668284c19b139557233bed1d3'
                    }
                    xsp_read_ast_contract: {
                        table: 'sys_scope_privilege'
                        id: '9f1293e61c514cd9aac611d5f2fd2e4a'
                    }
                    xsp_read_cmdb_application_product_model: {
                        table: 'sys_scope_privilege'
                        id: '13d28906822046778ecf5eb1ba8bb140'
                    }
                    xsp_read_cmdb_ci_aircraft: {
                        table: 'sys_scope_privilege'
                        id: '4da47408199f432197777aebcc216ebd'
                    }
                    xsp_read_cmdb_ci_api: {
                        table: 'sys_scope_privilege'
                        id: '923e3b53260b4c8f9abf2d2f4aa40fd3'
                    }
                    xsp_read_cmdb_ci_app_server_tomcat: {
                        table: 'sys_scope_privilege'
                        id: 'faa497dba07c47c3a21a523de3c8c306'
                    }
                    xsp_read_cmdb_ci_appl: {
                        table: 'sys_scope_privilege'
                        id: 'fa87069b4f5c4af895bb83490c8f0ba4'
                    }
                    xsp_read_cmdb_ci_appl_ai_application: {
                        table: 'sys_scope_privilege'
                        id: '38a4d342b3944ee69a8addb54e91f106'
                    }
                    xsp_read_cmdb_ci_business_app: {
                        table: 'sys_scope_privilege'
                        id: '4027a8c34fbf4c2e967e1a4bb30d9910'
                    }
                    xsp_read_cmdb_ci_business_capability: {
                        table: 'sys_scope_privilege'
                        id: 'ab04013a6a084931b0388c861e2c1fff'
                    }
                    xsp_read_cmdb_ci_business_process: {
                        table: 'sys_scope_privilege'
                        id: '37c10cd2cd0f48328cd0498b51303077'
                    }
                    xsp_read_cmdb_ci_data_service_instance: {
                        table: 'sys_scope_privilege'
                        id: '033902a4c6024051b7d09399d2fba2b1'
                    }
                    xsp_read_cmdb_ci_db_postgresql_instance: {
                        table: 'sys_scope_privilege'
                        id: '395f820f46e44cc7b15de6832ddde8cc'
                    }
                    xsp_read_cmdb_ci_endpoint_http: {
                        table: 'sys_scope_privilege'
                        id: 'de16e3c70644430d93849529b5291f4d'
                    }
                    xsp_read_cmdb_ci_facility_service_instance: {
                        table: 'sys_scope_privilege'
                        id: '2b4954a216f14ea4ab48aa70246a4358'
                    }
                    xsp_read_cmdb_ci_function_ai: {
                        table: 'sys_scope_privilege'
                        id: 'd85632b5ac814ac19e0d1ff800194c0a'
                    }
                    xsp_read_cmdb_ci_hvac: {
                        table: 'sys_scope_privilege'
                        id: 'd2fb188b01984e14a72e04ef33af63b5'
                    }
                    xsp_read_cmdb_ci_information_object: {
                        table: 'sys_scope_privilege'
                        id: '99781eb4d53d4383b4e570d30d4c3418'
                    }
                    xsp_read_cmdb_ci_iot: {
                        table: 'sys_scope_privilege'
                        id: '8f3662163cd34d8ba87027768e646f49'
                    }
                    xsp_read_cmdb_ci_linux_server: {
                        table: 'sys_scope_privilege'
                        id: '9b37290e2e0b4e14920a43d75b626f79'
                    }
                    xsp_read_cmdb_ci_med_diagnostic_imaging: {
                        table: 'sys_scope_privilege'
                        id: '0f792c9352684e76ae2dc84cae53f00a'
                    }
                    xsp_read_cmdb_ci_operational_process_service_instance: {
                        table: 'sys_scope_privilege'
                        id: '1d450a3736ff45a1a70e7d9dc308bf47'
                    }
                    xsp_read_cmdb_ci_power_eq: {
                        table: 'sys_scope_privilege'
                        id: 'e00f1a1f90e045c1914589452a2c1311'
                    }
                    xsp_read_cmdb_ci_query_based_service: {
                        table: 'sys_scope_privilege'
                        id: '68bd4f9c85ec4a069b909da9864bfb08'
                    }
                    xsp_read_cmdb_ci_sdlc_component: {
                        table: 'sys_scope_privilege'
                        id: 'e4cb80200d8248828df071adad105cdf'
                    }
                    xsp_read_cmdb_ci_service_business: {
                        table: 'sys_scope_privilege'
                        id: '5deb451911a24c76a1aca1ca7cc19c02'
                    }
                    xsp_read_cmdb_ci_service_discovered: {
                        table: 'sys_scope_privilege'
                        id: '688432ad335b4d03a25bc7a53fe182ec'
                    }
                    xsp_read_cmdb_ci_service_industry_equipment: {
                        table: 'sys_scope_privilege'
                        id: '64593245a3984cc3ad18b4a4178cd882'
                    }
                    xsp_read_cmdb_ci_service_technical: {
                        table: 'sys_scope_privilege'
                        id: '8f871eac8c7e4b7eaf3ba29d4a8ad442'
                    }
                    xsp_read_cmdb_ci_storage_device: {
                        table: 'sys_scope_privilege'
                        id: 'c7c51fc0424d4ab5ab5d756e990b091f'
                    }
                    xsp_read_cmdb_ci_web_server: {
                        table: 'sys_scope_privilege'
                        id: '1ae3923e7f4f4bbe8cb88a00b7b09429'
                    }
                    xsp_read_cmdb_group: {
                        table: 'sys_scope_privilege'
                        id: '4c22b52ee5be4eee8ecf5e69aac186f0'
                    }
                    xsp_read_cmdb_group_contains_encoded_query: {
                        table: 'sys_scope_privilege'
                        id: '53e2317510d7479cb40ed77c67458a35'
                    }
                    xsp_read_cmdb_hardware_product_model: {
                        table: 'sys_scope_privilege'
                        id: 'e91ff462f71f40408aa6617ce6aa73cb'
                    }
                    xsp_read_cmdb_rel_ci: {
                        table: 'sys_scope_privilege'
                        id: '6c49345401d44e24acf4cc546f1c7e8b'
                    }
                    xsp_read_cmdb_rel_type: {
                        table: 'sys_scope_privilege'
                        id: 'fc1ecb387e52457b98995f2ef6e7cf99'
                    }
                    xsp_read_cmn_building: {
                        table: 'sys_scope_privilege'
                        id: 'b0fd5e4c30bb4075a7bb7dc23379acf0'
                    }
                    xsp_read_cmn_department: {
                        table: 'sys_scope_privilege'
                        id: 'ab64ae742a3b4adcacdc9c91dbd4d9ee'
                    }
                    xsp_read_cmn_location: {
                        table: 'sys_scope_privilege'
                        id: '28c1327c6392422f8b9e947eeaff9cc3'
                    }
                    xsp_read_cmn_value_stream: {
                        table: 'sys_scope_privilege'
                        id: 'eb2c60768cf04e0289dc038f820f68ae'
                    }
                    xsp_read_core_company: {
                        table: 'sys_scope_privilege'
                        id: 'd8f9db6b1f17464ab42315c8b9466691'
                    }
                    xsp_read_sa_m2m_service_entry_point: {
                        table: 'sys_scope_privilege'
                        id: '7c32870e0e0c40bdace32eb8bf1c2f1f'
                    }
                    xsp_read_sc_cat_item: {
                        table: 'sys_scope_privilege'
                        id: '9d4cac374a1f403799869a481975fc67'
                    }
                    xsp_read_sc_catalog: {
                        table: 'sys_scope_privilege'
                        id: '5fb736457e3440939aee12fa74fbe1ff'
                    }
                    xsp_read_service_offering: {
                        table: 'sys_scope_privilege'
                        id: '32ff276ec78e402aafd883b20253b2bf'
                    }
                    xsp_read_service_subscribe_sys_user_grp: {
                        table: 'sys_scope_privilege'
                        id: 'e0582facbbc44c3fbf678bc52e43aa6c'
                    }
                    xsp_read_sn_align_core_demand: {
                        table: 'sys_scope_privilege'
                        id: 'a1bb398bc66c4a85ba0350b91cae00aa'
                    }
                    xsp_read_sn_align_core_planning_item: {
                        table: 'sys_scope_privilege'
                        id: 'b4030b4622ed4238a3efd7b4654decc8'
                    }
                    xsp_read_sn_align_core_product_idea: {
                        table: 'sys_scope_privilege'
                        id: 'a7dd827ef10f4c0d96e6a9e8db6b1d22'
                    }
                    xsp_read_sn_gf_goal: {
                        table: 'sys_scope_privilege'
                        id: 'e9e39d3f8c364f15863b1c5509056444'
                    }
                    xsp_read_sn_gf_goal_target: {
                        table: 'sys_scope_privilege'
                        id: '98db4fd0bce041fba3f4d3e157e04e77'
                    }
                    xsp_read_sn_gf_strategy: {
                        table: 'sys_scope_privilege'
                        id: 'f20e1464145f40e7a760c47de0400dcd'
                    }
                    xsp_read_spm_service_portfolio: {
                        table: 'sys_scope_privilege'
                        id: '76361f068c724899acf078709b388334'
                    }
                    xsp_read_sys_user_group: {
                        table: 'sys_scope_privilege'
                        id: '425999a2e6574974adb0f4efa4e08ea2'
                    }
                    xsp_write_ast_contract: {
                        table: 'sys_scope_privilege'
                        id: '3ae9d542f51d4577adf3626e00be8e47'
                    }
                    xsp_write_cmdb_application_product_model: {
                        table: 'sys_scope_privilege'
                        id: '54166673101542eb9bf15d0fdbe973ce'
                    }
                    xsp_write_cmdb_ci_aircraft: {
                        table: 'sys_scope_privilege'
                        id: '51e41ce1235a40e39306ac47622d57ca'
                    }
                    xsp_write_cmdb_ci_api: {
                        table: 'sys_scope_privilege'
                        id: '35297ebe52e347c8b5480eb8cc5e9759'
                    }
                    xsp_write_cmdb_ci_app_server_tomcat: {
                        table: 'sys_scope_privilege'
                        id: 'd2084fa48b0a4c18ae81c0fef925b8ab'
                    }
                    xsp_write_cmdb_ci_appl: {
                        table: 'sys_scope_privilege'
                        id: 'a4b182e5e53e4cf1a77720090d851d74'
                    }
                    xsp_write_cmdb_ci_appl_ai_application: {
                        table: 'sys_scope_privilege'
                        id: '2af8f141d3f14cb1a3b59c4839db3a8a'
                    }
                    xsp_write_cmdb_ci_business_app: {
                        table: 'sys_scope_privilege'
                        id: '42a7ff9b875245bb8cdc2a4dff911bb2'
                    }
                    xsp_write_cmdb_ci_business_capability: {
                        table: 'sys_scope_privilege'
                        id: 'a1a94331ef9a48918da1fd8d4379f29c'
                    }
                    xsp_write_cmdb_ci_business_process: {
                        table: 'sys_scope_privilege'
                        id: '13478d5f353047d9bb27394c32b87217'
                    }
                    xsp_write_cmdb_ci_data_service_instance: {
                        table: 'sys_scope_privilege'
                        id: '56ed5d92835e4909a3709220e29b6e9c'
                    }
                    xsp_write_cmdb_ci_db_postgresql_instance: {
                        table: 'sys_scope_privilege'
                        id: '097ab7440ed24efbbd8232b479440598'
                    }
                    xsp_write_cmdb_ci_endpoint_http: {
                        table: 'sys_scope_privilege'
                        id: '881ababd679a4cb19d3776c2fc521dfb'
                    }
                    xsp_write_cmdb_ci_facility_service_instance: {
                        table: 'sys_scope_privilege'
                        id: '813246e185c44c738b950179fc40d8df'
                    }
                    xsp_write_cmdb_ci_function_ai: {
                        table: 'sys_scope_privilege'
                        id: '8d159d6183694203b4af85c8752adafe'
                    }
                    xsp_write_cmdb_ci_hvac: {
                        table: 'sys_scope_privilege'
                        id: 'aa5983736c544400b01991c4b97d7281'
                    }
                    xsp_write_cmdb_ci_information_object: {
                        table: 'sys_scope_privilege'
                        id: '18eadd6a45d1464e9a69ef2a479d0cae'
                    }
                    xsp_write_cmdb_ci_iot: {
                        table: 'sys_scope_privilege'
                        id: '3e6a55589c994ff1ab7e1c4344b6e342'
                    }
                    xsp_write_cmdb_ci_linux_server: {
                        table: 'sys_scope_privilege'
                        id: 'c68cec2ed7894da2a405f0636fe480ae'
                    }
                    xsp_write_cmdb_ci_med_diagnostic_imaging: {
                        table: 'sys_scope_privilege'
                        id: 'd570b8666d7546d2a822f2ae70b4d84e'
                    }
                    xsp_write_cmdb_ci_operational_process_service_instance: {
                        table: 'sys_scope_privilege'
                        id: '1c4410379bf542cdbbe6311678666f96'
                    }
                    xsp_write_cmdb_ci_power_eq: {
                        table: 'sys_scope_privilege'
                        id: '27d3671b78124a9bb0cb63406259f05b'
                    }
                    xsp_write_cmdb_ci_query_based_service: {
                        table: 'sys_scope_privilege'
                        id: 'de0c2515fcd54d03987ebf9edbbc429f'
                    }
                    xsp_write_cmdb_ci_sdlc_component: {
                        table: 'sys_scope_privilege'
                        id: '24be0ab4c514418a9d507bd9dedcd2ca'
                    }
                    xsp_write_cmdb_ci_service_business: {
                        table: 'sys_scope_privilege'
                        id: 'b9b1798f78ba4b438d1f692a7f9e7e17'
                    }
                    xsp_write_cmdb_ci_service_discovered: {
                        table: 'sys_scope_privilege'
                        id: 'b6f2dec61561414888e1aefa01bcae13'
                    }
                    xsp_write_cmdb_ci_service_industry_equipment: {
                        table: 'sys_scope_privilege'
                        id: 'a2d7299ec6244558bfc86cabe2a8db62'
                    }
                    xsp_write_cmdb_ci_service_technical: {
                        table: 'sys_scope_privilege'
                        id: '8ed0e00567174cd98cef747e6451ab73'
                    }
                    xsp_write_cmdb_ci_storage_device: {
                        table: 'sys_scope_privilege'
                        id: '73055add5a8a46bcb42dd27bfc919709'
                    }
                    xsp_write_cmdb_ci_web_server: {
                        table: 'sys_scope_privilege'
                        id: 'c447f231e7d345dd970dd9a79f83c74a'
                    }
                    xsp_write_cmdb_group: {
                        table: 'sys_scope_privilege'
                        id: '5914f7f0836349c5972b647419356e01'
                    }
                    xsp_write_cmdb_group_contains_encoded_query: {
                        table: 'sys_scope_privilege'
                        id: '5d9259a473d14eef8909673b05441256'
                    }
                    xsp_write_cmdb_hardware_product_model: {
                        table: 'sys_scope_privilege'
                        id: 'ea40d66fb5f84451a1e8ca35a78897aa'
                    }
                    xsp_write_cmn_building: {
                        table: 'sys_scope_privilege'
                        id: '35b0900c164945cb819f8e90c6dc1fa3'
                    }
                    xsp_write_cmn_department: {
                        table: 'sys_scope_privilege'
                        id: 'c63e64966f4248fd9cef95d0910671b9'
                    }
                    xsp_write_cmn_location: {
                        table: 'sys_scope_privilege'
                        id: '6b81b0876c5e458fadfcce7469b4ba2e'
                    }
                    xsp_write_cmn_value_stream: {
                        table: 'sys_scope_privilege'
                        id: '9c187fdb51254c8986a4923c82de8b61'
                    }
                    xsp_write_core_company: {
                        table: 'sys_scope_privilege'
                        id: '5cda8f9a7ff64d8d8d6ba728296cbbd2'
                    }
                    xsp_write_sa_m2m_service_entry_point: {
                        table: 'sys_scope_privilege'
                        id: '9b7d03257453442991d38eab4883ebb2'
                    }
                    xsp_write_service_offering: {
                        table: 'sys_scope_privilege'
                        id: 'acbbc1c31d544625b710dba45c9a25ca'
                    }
                    xsp_write_service_subscribe_sys_user_grp: {
                        table: 'sys_scope_privilege'
                        id: '854ab33e46994664aff8fe71ce2dfdde'
                    }
                    xsp_write_sn_align_core_demand: {
                        table: 'sys_scope_privilege'
                        id: '69dbcbb365a142c1b0ecb9c2eed23555'
                    }
                    xsp_write_sn_align_core_planning_item: {
                        table: 'sys_scope_privilege'
                        id: '160026171182409e82559d1431129bb6'
                    }
                    xsp_write_sn_align_core_product_idea: {
                        table: 'sys_scope_privilege'
                        id: '90d257d2c475498caba62d61a3bdfde0'
                    }
                    xsp_write_sn_gf_goal: {
                        table: 'sys_scope_privilege'
                        id: '8a633c0932c140adb58fd21776ed4ce0'
                    }
                    xsp_write_sn_gf_goal_target: {
                        table: 'sys_scope_privilege'
                        id: '210bf5165e114bccb22f0dfe46291cfa'
                    }
                    xsp_write_sn_gf_strategy: {
                        table: 'sys_scope_privilege'
                        id: '04bdcb1d7a534196abd8049ae49c1d5b'
                    }
                    xsp_write_spm_service_portfolio: {
                        table: 'sys_scope_privilege'
                        id: 'dbbaa63d9a0a414183aefe10a56e790a'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '0034fa9841724eaa8d760547688edda0'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'started'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '010a75218e994447a051b22a00e0a88f'
                        key: {
                            sys_ui_form: {
                                id: '0281affa172943efb2a1514080e5c31e'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '0281affa172943efb2a1514080e5c31e'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '02c9f1ba77cd401990f546af832a0718'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'from_key'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '031e1a217fc0439ba75ab7db55752271'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'game_key'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '045a107e663943739bd4dbfd14d40605'
                        key: {
                            logical_table_name: 'x_1925408_csdmgame_sess_link'
                            col_name_string: 'session,from_key,to_key,link_type'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '08a9c9b5ec494159a622e1f9509f9434'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0cef60782ae1443eaf9ad460c4a5468a'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0d3c77d362ac4f9fbf8f6cadba39811c'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'revenue'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0dbb71ff2f2f44218eb41ce57a9027c4'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'stars'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '116cab973a74496ba948ffb77bed49f5'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'player'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1357cc587af84d42be434f444e5edebe'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'game_step'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '14057c9864e84cb99311f1dc25a29650'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '15049b087a4b4c0aada668215b3b0919'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_kind'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '173b1b5f253946a9a51e99417460f82c'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'display_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1a3b1478c249483598121e55ce9db98c'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'max_xp'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1a48be2809c6451e9cf65a08526bdf61'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'label'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1ac7de3df8d449b791cd62404b18a579'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'kind'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1c88dee35582402f93602571a93028d3'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1cfb283819624aea928784ada0f290fa'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'status'
                            value: 'reset'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1e61f1d68d5d435b928e6d180e3dde56'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'max_xp'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '232f145eec044977a21848f1df1c44b4'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'to_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '24057f8b293348da96cb878a40be3613'
                        key: {
                            category: 'x_1925408_csdmgame_session'
                            prefix: 'CQ'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '25790feb791d491a954be768b119aa29'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '27188f9a02924fa0b3f7422be3705e55'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'stars'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '28711b65b49f4f5db1dacc6a7fff992e'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2a3eb4bc8f114238924205515d0fe91c'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2ad812339d07482683562840aa74649a'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'industry'
                            value: 'health'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '2ce7b0d0a5cb4abea8afcb3a83cb11eb'
                        key: {
                            name: 'aiux-source c2cd0a68e40dbe9cfc0a674f663c0e1b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2e032769c9c8440485180da12263f619'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'started'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '2f7c944c2e44484b8f1377536ea0125f'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31c0fbfaee624391aec02aaafc50a665'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '32e92fff4273455680de505900aba3bf'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'target_table'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '3651ad3b042a4217b304163f63128f5a'
                        key: {
                            sys_ui_form: {
                                id: '96937598c35a4aa2b7b8d12a607727cd'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '36933fa1cc4e446e94d25b9c3607c02a'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'cmdb_relationship'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '388410e07b43477db3a272f01e29a128'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_table'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3ed850a0adb747c094228ebedfbf2f06'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                            value: 'delivery'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f141228847e4ff18236fad36385b8ed'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                            value: 'portfolio'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '40974504e939419b9b837c1437540c83'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '409f98bd73a040af9a770ea21c332293'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4197106bdcbf48139db27b44a1633a50'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'session'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '41b3792bbf7245908a116402357f56cf'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kind'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '433a07728ce2476c9be4ae4664e9149b'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'capital'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43ac6c66136448458f19e64e96aa17d5'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'revenue'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '43f5d0d52d6b4163a305924b1bb1c449'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'label'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '450df8f8e24941b3bbb603ba7a9672ba'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'target_record'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4626fb0b28c94a83bacf720102139bb7'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'sys_domain_path'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '47b2c471e65147b0b7f49b88e10c8119'
                        key: {
                            logical_table_name: 'x_1925408_csdmgame_session'
                            col_name_string: 'status,xp'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '489c408baa98430d9f6d308c5224250b'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '494300f5ac204ffa98d22104ab3af01f'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outage_cost'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4aab34dce6184380916953d74a07fe76'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'sys_domain_path'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4e53574d193e46159e56e3a515e8311a'
                        key: {
                            sys_security_acl: '2819055301df44cda6de3b74a9494cad'
                            sys_user_role: {
                                id: 'c60b2da1959046b882b3324b9bbb56e5'
                                key: {
                                    name: 'x_1925408_csdmgame.player'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4f1e1acd74184608b4c94e4711673644'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '527fcb99f0da4f46a37e5a6085395779'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'display_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '52e150b1c65049638a6b04804b5c4175'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'session'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '54b63d38254a44998db97a3a60391837'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'industry'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5678761abb86442eb2ecbc6e6dfca59a'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                            value: 'consumption'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '579996c4ada641fa8736681c09192ff5'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'choices'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59e1678555404aaaa245ea0b12bc53db'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5a17cf90ca7242769df4182eb3253368'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'capital'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5afd432013c44c4c95ca86d3eb2b01d2'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'session'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5b1388f5336649adb659055db5ae51d1'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'capital'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5d6cb5ca120145a1841393f0dd110e6a'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'status'
                            value: 'complete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e672310685a4f9b9f15e1e813e835b8'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'choices'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5ea9cfaeea3243fd92eb9b8d65a512f4'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '60154bf8b121464b9805de5b0c863a43'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '60d8b93ef5d74be4997d512fb2c6512a'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'game_step'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '612d03e4fefe4aff97d478709b3fd6bf'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '617d5d5587e9480bab181c8c008b37b6'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '61ab704510394149ade3fc62da2f8981'
                        key: {
                            sc_cat_item: '3210ad4d42ab49c28a400a5313fdaffe'
                            sc_catalog: 'aa0fe2a6666a46d085cf8b81dcf32d7a'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '61f0aa27591a49e5aa2ffd31a680e400'
                        key: {
                            sc_cat_item: '77cdd8b351c642929b9963c7b26df9de'
                            sc_catalog: 'aa0fe2a6666a46d085cf8b81dcf32d7a'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6394026aae7d4b5caa1a5ce2547b66bb'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'session'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '64a9653cced34cb0bb035c31ff651fd0'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '697d7476f55f4f9cb66ef94469591981'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_kind'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6a6573ecf1204531b4d01661806fc239'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_kind'
                            value: 'extension'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d219dc3120b401c81379fae56b28a3c'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'sys_domain_path'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6e07e444b79a4a4f9e2819cf1ccdd31d'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'session'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '727c2e5003fd4d7685581fb24bf10a28'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'xp'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '72ca8a690c8d4dd999b21dbf71c4bb44'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72d856f947454902b40f6a6cb944e374'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'note'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '758f5884c0e043b885d64dbd1b2066c4'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            caption: 'Session Record'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '75e02c81a9844805a4b37c6b00ebf569'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b85752087e649b9b16d18aa6bf7060d'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'note'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7ebf9fcda36a420ab1ffdb4e3145a8a6'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'session'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '852fdf994b9f4eb48aca24a3adc068f2'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'industry'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '899263f624e14999a119eb9d1a9b2139'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'player'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8c42bb51f6ca49d3ae025620a05cd1b3'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'choices'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c4f55ea1d9f4346803da42187f53405'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'revenue'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8c7daaa4721844b199cb70b660b8ba9f'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                            value: 'design'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8de75211da4d43588651c7a5c16a194f'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'cmdb_relationship'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8ed0f944420f4c8d82e94f10ed9db7b1'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '90850a36d0314b33a35e511eeb743166'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'sys_domain_path'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '90f5b2ec47d04c08ac33ca859a10520d'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'from_key'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93bf6e3c724b4149975ea6359dca9219'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'from_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '93fb710ba6ff4c598c2a6dad26bb0da6'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'to_key'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '952021155964473d9b9566a949bc0bd5'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_record'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '959ae2df71b344fe8b26ff446a17f472'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_kind'
                            value: 'map'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '967bc51269d247e3865652c4caf7d68b'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                            value: 'ideation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '96937598c35a4aa2b7b8d12a607727cd'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97ba1873cd8849ac8ca9685e062a4ad4'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'xp'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9855404f8e754836858d84b78f2b2c9d'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'display_name'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '98bafbfe06a14b3598f458bfe66c0725'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'sys_domain_path'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '9c411f4cd2e843de8f3738713681c3bb'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'industry'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '9c709b0325b1494aab2b66472f8b5872'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            caption: 'Session Link'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9f3bc1f3cf644e7d83c7877fd5d7b01e'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_kind'
                            value: 'reference'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f4d096a32314bec8e30367e8e749847'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'game_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9fc8804a14c54dfab5c10e0510566243'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'stars'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a0c83d02cf884be18c057225687e3a58'
                        key: {
                            name: 'x_1925408_csdmgame.player'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a258e6ba7e4448f1af5ee72d2c55bafa'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a2d404dde01947208e4e74a70abacc60'
                        key: {
                            sys_security_acl: '25f4c1c66a814fa9af67d3914abafe47'
                            sys_user_role: {
                                id: 'a0c83d02cf884be18c057225687e3a58'
                                key: {
                                    name: 'x_1925408_csdmgame.player'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'a4cff13d1f4d4a9ea7c15d5771da08f3'
                        key: {
                            logical_table_name: 'x_1925408_csdmgame_session'
                            col_name_string: 'player,status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a5319d908e7d4c68ab1f36267937ca93'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'industry'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a67a6b88a48d405b9ebdc3f2d6f41201'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'completed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6a00acab9714fe7a01e244962f92b15'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'xp'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'a737d07c4066447fb37aaface63eaa22'
                        key: {
                            logical_table_name: 'x_1925408_csdmgame_sess_record'
                            col_name_string: 'session,game_key'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a87f2bdb3a6141db82b0df4ddcb13b5e'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'a99c41934f35493ab1ecdfd34764a03c'
                        key: {
                            sys_ui_form: {
                                id: 'ff51e9869f9b4b5c80abbca7c3c69c55'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ab29098d8e934734b1446ab8b88cd81c'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'target_record'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aef496653b5f4d19a5f0e7ce9215751b'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'completed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'afc23ef0ec2e434eac3112bf09859d02'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'game_step'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b030c6c633bc4debaf47cd5cda544fb3'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'outage_cost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b1b9840166f246a396669c0594f9d2bd'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'run_cost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b22118ed6bb343e69ea17c99df44cd24'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b439b5df225b4239ad62ef7266ab60a6'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b5245b922d644910800fdff3d3854017'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_kind'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b5d1ecce80334e44b2286c687ae72d0f'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'sys_domain_path'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b7000be8c7594628920397970ede2959'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c013a64adc15488aaa9df22c6390aafc'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'started'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c034219af8a24f028ce13056f298d029'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'status'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c365d20a077a413696b8de153a96f33f'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'link_kind'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c43fae12150e4aa197120b77cfe117c1'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c537c0b51f4e49b38ef5cb7e97f71dab'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c70a22dab9a14063b5ed37b4d908e570'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'run_cost'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7888e59c06b443fa1e4c84601ed9083'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7e6ae71277846f4b400101b8e8842bd'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cmdb_relationship'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8a422d426214379b936e48f436cb5b7'
                        key: {
                            sys_security_acl: '9ad169a1dc6548929b45b9dd0e81ca95'
                            sys_user_role: {
                                id: '5e76450defda4ce8b51282c7e4fd14ff'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cae62f64a18b477191368a0542d34599'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'completed'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ce864abfb8114d018c472d2a70722375'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            caption: 'Game Session'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd081baa84eac49c4997f2e4e26f6441b'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd0e6d37c11004d739539c68278ccd366'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'target_table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd16c4981ddac4103919ea179da797dd4'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'outage_cost'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd16f0a77fac246da8ad7de62be0e726d'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd3fa88b8ec4745f0b74f438ac2480a88'
                        key: {
                            sys_security_acl: 'bdcaa57af326451f91aabaccd65223a0'
                            sys_user_role: {
                                id: 'c60b2da1959046b882b3324b9bbb56e5'
                                key: {
                                    name: 'x_1925408_csdmgame.player'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd4c2c6803f1d4ea2a1ddfff72637304a'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                            value: 'foundation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd81de06792614649b5ce64d8d67cb8f4'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                            value: 'build'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd8a7c052b43e46b0bc612a6fa4d356d7'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd96063c10651466b959001f08ed5ee18'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'game_step'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd964b65689bb437cb7facf8d3ae91c29'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dde9f4ccbbfe4b3db2fe390dc08deb45'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'run_cost'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'deb7497633874e51bbe51d34696895bb'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'max_xp'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'df1cb0047d4b44468a39c955093db66f'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'domain'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e2fd69d42fec407cbd408ef6663497a4'
                        key: {
                            sys_ui_section: {
                                id: '9c709b0325b1494aab2b66472f8b5872'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_link'
                                    caption: 'Session Link'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'link_type'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e43ec60e8f4945f2937ea6ecc04e62c7'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'domain'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e5b38e52eeed472dbedff5fb7f33151a'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'label'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e7fc21ec64dc45178e904959cc2ab3f7'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'player'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'ea8eb30a26e34d879803bab392a796e2'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ebedca779a7e40038091964287941525'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_type'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: 'ebf6c6cff8e440e09bf3f8e3546f27a3'
                        key: {
                            sc_cat_item: '97a08203c51047fc8f463a4cd9185213'
                            sc_catalog: 'aa0fe2a6666a46d085cf8b81dcf32d7a'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed25bdcd50cf4d7986f6354ecc5ba054'
                        key: {
                            name: 'x_1925408_csdmgame_sess_record'
                            element: 'kind'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ee59dd2757984f7ea8fbd02ecb6711fb'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'industry'
                            value: 'hospitality'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f0b85cb7f0194c76a560bfb4919f8a42'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f0cb8dc5088549539d2631e524c59fd6'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'to_key'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f63151feb9ce437d9f23676212065961'
                        key: {
                            sys_ui_section: {
                                id: 'ce864abfb8114d018c472d2a70722375'
                                key: {
                                    name: 'x_1925408_csdmgame_session'
                                    caption: 'Game Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f791465ef7b7462fb404f13fa9f01605'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'note'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f7fef77b06f54ffd82909a413b32ff13'
                        key: {
                            application_file: 'c2cd0a68e40dbe9cfc0a674f663c0e1b'
                            source_artifact: '2ce7b0d0a5cb4abea8afcb3a83cb11eb'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fa5898f7a6474349bcc62d6081b00425'
                        key: {
                            name: 'x_1925408_csdmgame_sess_link'
                            element: 'link_kind'
                            value: 'cmdb'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fcbd6695461d4c32aabe8a3d2c996cc4'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            element: 'industry'
                            value: 'aviation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fdec50b81d144b338f435bd481faf134'
                        key: {
                            sys_ui_section: {
                                id: '758f5884c0e043b885d64dbd1b2066c4'
                                key: {
                                    name: 'x_1925408_csdmgame_sess_record'
                                    caption: 'Session Record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'game_key'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'ff51e9869f9b4b5c80abbca7c3c69c55'
                        key: {
                            name: 'x_1925408_csdmgame_session'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                ]
            }
        }
    }
}
