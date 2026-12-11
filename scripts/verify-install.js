/* global GlideRecord, gs, x_1925408_csdmgame */
// CSDM Quest: install check. Read only: it changes nothing on the instance.
// Run it in the app scope after installing the app and doing the one-time admin steps (README):
//   pnpm exec now-sdk exec --file scripts/verify-install.js --scope x_1925408_csdmgame [--auth <alias>]
// or paste it into Scripts - Background with the scope set to "CSDM Quest".
// Every line should start with PASS. WARN lines are optional extras; FAIL lines need fixing before players start.
(function () {
    var out = [];
    var fails = 0;
    function line(status, text) {
        if (status === 'FAIL') fails++;
        out.push(status + '  ' + text);
    }
    function tableExists(t) {
        return new GlideRecord(t).isValid();
    }

    // 1. The app itself
    try {
        new x_1925408_csdmgame.CsdmQuestApi();
        line('PASS', 'Script Include x_1925408_csdmgame.CsdmQuestApi');
    } catch (e) {
        line('FAIL', 'Script Include x_1925408_csdmgame.CsdmQuestApi: ' + e.message);
    }
    ['x_1925408_csdmgame_session', 'x_1925408_csdmgame_sess_record', 'x_1925408_csdmgame_sess_link'].forEach(function (t) {
        line(tableExists(t) ? 'PASS' : 'FAIL', 'App table ' + t);
    });

    // 2. Tables the aviation game writes to (CSDM 5 and the plugins that provide them)
    var tables = ['ast_contract', 'cmdb_application_product_model', 'cmdb_ci_aircraft', 'cmdb_ci_api', 'cmdb_ci_app_server_tomcat',
        'cmdb_ci_business_app', 'cmdb_ci_business_capability', 'cmdb_ci_business_process', 'cmdb_ci_db_postgresql_instance',
        'cmdb_ci_endpoint_http', 'cmdb_ci_information_object', 'cmdb_ci_linux_server', 'cmdb_ci_operational_process_service_instance',
        'cmdb_ci_query_based_service', 'cmdb_ci_sdlc_component', 'cmdb_ci_service_business', 'cmdb_ci_service_discovered',
        'cmdb_ci_service_technical', 'cmdb_ci_web_server', 'cmdb_group', 'cmdb_group_contains_encoded_query',
        'cmdb_hardware_product_model', 'cmn_location', 'cmn_value_stream', 'core_company', 'service_offering',
        'sn_align_core_demand', 'sn_align_core_product_idea', 'sn_gf_goal', 'sn_gf_goal_target', 'sn_gf_strategy',
        'spm_service_portfolio', 'apm_application_category'];
    var missingTables = tables.filter(function (t) { return !tableExists(t); });
    line(missingTables.length ? 'FAIL' : 'PASS', tables.length + ' CSDM tables' + (missingTables.length ? ': missing ' + missingTables.join(', ') : ''));

    // 3. CMDB relationship types (a missing one makes that link map-only in the game)
    var types = ['Operationalizes::Operationalized by', 'Provided by::Provides', 'Uses::Used by', 'Contains::Contained by',
        'Depends on::Used by', 'Runs on::Runs', 'Receives data from::Sends data to'];
    var missingTypes = types.filter(function (n) { return !new GlideRecord('cmdb_rel_type').get('name', n); });
    line(missingTypes.length ? 'FAIL' : 'PASS', types.length + ' CMDB relationship types' + (missingTypes.length ? ': missing ' + missingTypes.join(', ') : ''));

    // 4. Reference data looked up by name
    line(new GlideRecord('apm_application_category').get('name', 'Service Delivery') ? 'PASS' : 'FAIL',
        'Application category "Service Delivery" (apm_application_category)');

    // 5. Shared records: the catalog ships with the app; the group is created by scripts/global/setup-global.js
    line(new GlideRecord('sc_catalog').get('title', 'Novarevo Booking (demo)') ? 'PASS' : 'FAIL', 'Catalog "Novarevo Booking (demo)"');
    ['Book YEG→ABV', 'Book YYZ→LOS', 'Book YQB→ACC'].forEach(function (n) {
        line(new GlideRecord('sc_cat_item').get('name', n) ? 'PASS' : 'FAIL', 'Catalog item "' + n + '"');
    });
    line(new GlideRecord('sys_user_group').get('name', 'Flight Operations') ? 'PASS' : 'FAIL',
        'Group "Flight Operations" (run scripts/global/setup-global.js)');

    // 6. Global cleanup Script Include (scripts/global/setup-global.js)
    var cleanup = null;
    try {
        cleanup = new global.CsdmQuestCleanup();
        line(typeof cleanup.resetSession === 'function' ? 'PASS' : 'FAIL', 'Script Include global.CsdmQuestCleanup');
    } catch (e) {
        line('FAIL', 'Script Include global.CsdmQuestCleanup: ' + e.message + ' (run scripts/global/setup-global.js)');
    }

    // 7. Application Access "Can delete" (docs/setup-application-access.md). Off = reset retires instead of deleting.
    if (cleanup) {
        ['sn_gf_strategy', 'sn_gf_goal', 'sn_gf_goal_target', 'cmn_value_stream', 'cmdb_ci_sdlc_component', 'cmdb_ci_aircraft', 'cmdb_ci_api']
            .forEach(function (t) {
                var why = cleanup._deletePolicy(t);
                line(why ? 'WARN' : 'PASS', 'Can delete on ' + t + (why ? ': ' + why + ' (reset will retire these records)' : ''));
            });
    }

    // 8. Settings
    var domain = gs.getProperty('x_1925408_csdmgame.domain', '');
    line('PASS', 'Game domain (x_1925408_csdmgame.domain): ' + (domain || "empty = each player's own domain"));

    out.push(fails ? fails + ' check(s) failed.' : 'All required checks passed.');
    gs.info('CSDM Quest install check\n' + out.join('\n'));
})();
