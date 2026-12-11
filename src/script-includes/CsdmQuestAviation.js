/* global Class */
/*
 * CsdmQuestAviation - the AVIATION industry record map (Novarevo Airways).
 *
 * plan(step, choices, number) returns { records: [...], links: [...] } in the shape CsdmQuestApi.createRecords /
 * createLinks accept. It only describes WHAT to create; CsdmQuestApi does the writing, prefixing, domain
 * stamping and bookkeeping. Content (names, tables, link types) follows the prototype (index.html) and the
 * phase 3 specification.
 *
 * choices:
 *   platform   'build' | 'buy'
 *   aircraft   'buy' | 'lease'
 *   lmx        '247' | 'day'                 Edmonton line maintenance hours
 *   assign     { 'C-NVA1': 'YEG–ABV', ... }  route per tail: 'YEG–ABV' | 'YYZ–LOS' | 'YQB–ACC' | 'Spare'
 *   goalRoutes number (target slider), goalOcc number (load factor %)
 *   price      { Y: 1450, J: 4800, F: 9500 } CA$ per fare
 */
var CsdmQuestAviation = Class.create();

CsdmQuestAviation.STEPS = ['found', 'idea', 'design', 'build', 'deliv', 'cons', 'port'];
CsdmQuestAviation.ROUTES = { 'YEG–ABV': 'r1', 'YYZ–LOS': 'r2', 'YQB–ACC': 'r3' };
CsdmQuestAviation.TAILS = ['C-NVA1', 'C-NVA2', 'C-NVA3', 'C-NVA4'];
CsdmQuestAviation.CAPS = [
    ['cap1', 'Passenger Air Transport', '1'],
    ['cap2', 'Long-Haul Flight Operations', '2'],
    ['cap3', 'Crew Scheduling', '2'],
    ['cap4', 'Fleet Management', '2'],
    ['cap5', 'Reservations & Ticketing', '2']
];
// [key, name, type, tier] - as COMPS_AV in the prototype
CsdmQuestAviation.COMPS = [
    ['sc1', 'aeroops-web-ui', 'Application'],
    ['sc5', 'nginx-web-config', 'Infrastructure'],
    ['sc2', 'dispatch-api', 'Application'],
    ['sc3', 'crew-roster-service', 'Application'],
    ['sc6', 'tomcat-app-config', 'Infrastructure'],
    ['sc7', 'schedule-engine', 'Application'],
    ['sc4', 'ops-db-config', 'Infrastructure'],
    ['sc8', 'network-security-config', 'Infrastructure']
];

CsdmQuestAviation.prototype = {
    initialize: function () {},

    // Validates and normalises the player's choices. Returns { ok, choices } or { ok:false, error }.
    normalise: function (c) {
        c = c || {};
        var out = {
            platform: c.platform === 'buy' ? 'buy' : c.platform === 'build' ? 'build' : '',
            aircraft: c.aircraft === 'lease' ? 'lease' : c.aircraft === 'buy' ? 'buy' : '',
            lmx: c.lmx === 'day' ? 'day' : c.lmx === '247' ? '247' : '',
            assign: {},
            goalRoutes: parseInt(c.goalRoutes, 10),
            goalOcc: parseInt(c.goalOcc, 10),
            price: {}
        };
        var a = c.assign || {};
        for (var i = 0; i < CsdmQuestAviation.TAILS.length; i++) {
            var t = CsdmQuestAviation.TAILS[i];
            var slot = String(a[t] || '');
            out.assign[t] = CsdmQuestAviation.ROUTES[slot] ? slot : 'Spare';
        }
        var p = c.price || {};
        ['Y', 'J', 'F'].forEach(function (k) { out.price[k] = parseInt(p[k], 10); });
        return { ok: true, choices: out };
    },

    // What a step needs before it can be planned.
    missing: function (step, c) {
        var need = {
            idea: ['goalRoutes', 'goalOcc'],
            design: ['platform', 'aircraft'],
            build: ['platform'],
            deliv: ['platform', 'lmx'],
            cons: ['price']
        }[step] || [];
        var miss = [];
        for (var i = 0; i < need.length; i++) {
            var k = need[i];
            if (k === 'price') { if (isNaN(c.price.Y) || isNaN(c.price.J) || isNaN(c.price.F)) miss.push('price.Y/J/F'); }
            else if (k === 'goalRoutes' || k === 'goalOcc') { if (isNaN(c[k])) miss.push(k); }
            else if (!c[k]) miss.push(k);
        }
        if (step === 'deliv') {
            var used = {};
            for (var t in c.assign) {
                if (!Object.prototype.hasOwnProperty.call(c.assign, t)) continue;
                var s = c.assign[t];
                if (s !== 'Spare') { if (used[s]) miss.push('assign: ' + s + ' has two aircraft'); used[s] = true; }
            }
            for (var r in CsdmQuestAviation.ROUTES) if (Object.prototype.hasOwnProperty.call(CsdmQuestAviation.ROUTES, r) && !used[r]) miss.push('assign: no aircraft on ' + r);
        }
        return miss;
    },

    plan: function (step, c, number) {
        var R = [], L = [];
        var rec = function (key, label, table, domain, fields, kind) {
            R.push({ key: key, label: label, table: table, domain: domain, kind: kind || key, fields: fields || undefined });
        };
        var cmdb = function (from, to, type) { L.push({ from: from, to: to, type: type, kind: 'cmdb' }); };
        var ref = function (from, to, type, note) { L.push({ from: from, to: to, type: type, kind: 'ref', note: note }); };
        var map = function (from, to, type) { L.push({ from: from, to: to, type: type, kind: 'map' }); };
        var build = c.platform === 'build';
        var i;

        if (step === 'found') {
            rec('co', 'Novarevo Airways', 'core_company', 'found');
            var locs = ['Edmonton YEG', 'Toronto YYZ', 'Quebec City YQB', 'Abuja ABV', 'Lagos LOS', 'Accra ACC'];
            for (i = 0; i < locs.length; i++) rec('loc' + (i + 1), locs[i], 'cmn_location', 'found', null, 'loc');
            rec('vs', 'Passenger Journey', 'cmn_value_stream', 'found');
            rec('bp', 'Network & Schedule Planning', 'cmdb_ci_business_process', 'found');
            rec('fops', 'Flight Operations', 'sys_user_group', 'found', null, 'grp');
        } else if (step === 'idea') {
            rec('idea', 'Canada–West Africa long-haul', 'sn_align_core_product_idea', 'idea');
            rec('pi', 'Demand: long-haul expansion', 'sn_align_core_demand', 'idea');
            rec('sp', 'Grow the Atlantic network', 'sn_gf_strategy', 'idea');
            rec('goal', 'Lead Canada–West Africa travel', 'sn_gf_goal', 'idea');
            // Goal Framework requires the goal on a target at insert ('Validate Target Mandatory').
            rec('tgt', c.goalRoutes + ' routes · ' + c.goalOcc + '%', 'sn_gf_goal_target', 'idea', { goal: '@goal' });
            ref('idea', 'pi', 'Promoted to demand');
            ref('pi', 'goal', 'Aligned to goal');
            ref('goal', 'tgt', 'Measured by target');
            ref('sp', 'goal', 'Goal serves priority');
        } else if (step === 'design') {
            for (i = 0; i < CsdmQuestAviation.CAPS.length; i++) {
                var cp = CsdmQuestAviation.CAPS[i];
                rec(cp[0], cp[1], 'cmdb_ci_business_capability', 'design', i === 0 ? { hierarchy_level: cp[2] } : { hierarchy_level: cp[2], parent: '@cap1' }, 'cap');
            }
            if (!build) {
                rec('appm', 'FlightDeck Cloud (vendor)', 'cmdb_application_product_model', 'found');
                rec('saas', 'Orinsoft SaaS subscription', 'ast_contract', 'found');
            }
            // Baseline APM category, looked up by name on the instance ('Check if Application Category is empty' rule).
            var appFields = { application_category: { lookup: 'apm_application_category', value: 'Service Delivery' } };
            if (!build) appFields.model_id = '@appm';
            rec('app', build ? 'Novarevo AeroOps' : 'FlightDeck Cloud', 'cmdb_ci_business_app', 'design', appFields);
            var infos = [['info1', 'Passenger profile', 'Contains PII'], ['info2', 'Flight manifest', 'Contains PII'], ['info3', 'Maintenance log', 'No PII']];
            for (i = 0; i < infos.length; i++) rec(infos[i][0], infos[i][1], 'cmdb_ci_information_object', 'design', { short_description: infos[i][2] }, 'info');
            rec('acm', 'Skyvane SV-950LR', 'cmdb_hardware_product_model', 'found');
            rec('acc', c.aircraft === 'lease' ? 'Aircraft lease' : 'Aircraft purchase', 'ast_contract', 'found');
            for (i = 0; i < CsdmQuestAviation.CAPS.length; i++) {
                cmdb('bp', CsdmQuestAviation.CAPS[i][0], 'Operationalizes::Operationalized by');
                cmdb(CsdmQuestAviation.CAPS[i][0], 'app', 'Provided by::Provides');
                map('vs', CsdmQuestAviation.CAPS[i][0], 'Value stream ↔ capability map');
            }
            for (i = 0; i < infos.length; i++) cmdb('app', infos[i][0], 'Uses::Used by');
            map('vs', 'bp', 'Value stream ↔ process map');
        } else if (step === 'build') {
            if (!build) return { records: R, links: L, note: 'Build & Integration is empty: the software was bought.' };
            for (i = 0; i < CsdmQuestAviation.COMPS.length; i++) {
                var sc = CsdmQuestAviation.COMPS[i];
                rec(sc[0], sc[1], 'cmdb_ci_sdlc_component', 'build', { type: sc[2].toLowerCase() }, 'SDLC · ' + sc[2]);
                cmdb('app', sc[0], 'Contains::Contained by');
            }
        } else if (step === 'deliv') {
            rec('as', build ? 'AeroOps – PROD' : 'FlightDeck Cloud – PROD', 'cmdb_ci_service_discovered', 'deliv');
            rec('r1', 'Long-haul Ops YEG–ABV', 'cmdb_ci_operational_process_service_instance', 'deliv', null, 'route');
            rec('r2', 'Long-haul Ops YYZ–LOS', 'cmdb_ci_operational_process_service_instance', 'deliv', null, 'route');
            rec('r3', 'Long-haul Ops YQB–ACC', 'cmdb_ci_operational_process_service_instance', 'deliv', null, 'route');
            var tech = { service_classification: 'Technical Service' };
            rec('tms', 'Fleet Maintenance & Eng.', 'cmdb_ci_service_technical', 'deliv', tech);
            rec('tps', 'App Hosting & Support', 'cmdb_ci_service_technical', 'deliv', tech);
            var offer = function (key, label, desc) { rec(key, label, 'service_offering', 'deliv', { service_classification: 'Technical Service', description: desc }, 'off'); };
            offer('lmy', 'Line Mx – Edmonton', c.lmx === 'day' ? 'Day shift 06–18 · 4 h response' : '24/7 on call · 45 min response');
            offer('lmt', 'Line Mx – Toronto', '24/7 on call · 45 min response');
            offer('lmq', 'Line Mx – Quebec City', '24/7 on call · 45 min response');
            offer('hcl', 'Heavy Check – Lagos', 'Whole Skyvane fleet · subscriber: Flight Ops');
            offer('aps', 'App Support – PROD 24/7', '24/7 · 15 min response');
            for (i = 0; i < CsdmQuestAviation.TAILS.length; i++) {
                var tail = CsdmQuestAviation.TAILS[i];
                rec(tail, tail, 'cmdb_ci_aircraft', 'deliv', { model_id: '@acm' }, 'aircraft');
            }
            rec('cgrp', 'Skyvane SV-950LR aircraft', 'cmdb_group', 'found');
            // The group's query: aircraft of this model whose name carries this session's prefix.
            rec('cgrpq', 'Skyvane SV-950LR aircraft (query)', 'cmdb_group_contains_encoded_query', 'found',
                { group: '@cgrp', class: 'cmdb_ci_aircraft', condition: 'model_id={@acm}^nameSTARTSWITH' + number + ' · ' }, 'query');
            rec('dcg', 'Skyvane long-haul fleet', 'cmdb_ci_query_based_service', 'deliv', { cmdb_group: '@cgrp', service_classification: 'Technical Service' });
            if (build) {
                rec('web1', 'aeroops-web-01', 'cmdb_ci_web_server', 'deliv', null, 'Web Server');
                rec('web2', 'aeroops-web-02', 'cmdb_ci_web_server', 'deliv', null, 'Web Server');
                rec('app1', 'aeroops-app-01', 'cmdb_ci_app_server_tomcat', 'deliv', null, 'Application Server');
                rec('app2', 'aeroops-app-02', 'cmdb_ci_app_server_tomcat', 'deliv', null, 'Application Server');
                rec('db', 'aeroops-db', 'cmdb_ci_db_postgresql_instance', 'deliv', null, 'Database Instance');
                for (i = 1; i <= 5; i++) rec('host' + i, 'aeroops Linux hosts ' + i, 'cmdb_ci_linux_server', 'deliv', null, 'Linux Server');
            } else {
                rec('ep', 'flightdeck.orinsoft.example', 'cmdb_ci_endpoint_http', 'deliv', null, 'Entry point (URL)');
                rec('api', 'FlightDeck integration API', 'cmdb_ci_api', 'deliv', null, 'API');
            }
            // CMDB relationships
            cmdb('app', 'as', 'Uses::Used by');
            if (build) for (i = 0; i < CsdmQuestAviation.COMPS.length; i++) if (CsdmQuestAviation.COMPS[i][2] === 'Application') cmdb(CsdmQuestAviation.COMPS[i][0], 'as', 'Contains::Contained by');
            ['r1', 'r2', 'r3'].forEach(function (r) { cmdb(r, 'as', 'Depends on::Used by'); });
            cmdb('lmy', 'r1', 'Contains::Contained by');
            cmdb('lmt', 'r2', 'Contains::Contained by');
            cmdb('lmq', 'r3', 'Contains::Contained by');
            cmdb('aps', 'as', 'Contains::Contained by');
            cmdb('hcl', 'dcg', 'Contains::Contained by');
            if (build) {
                ['web1', 'web2', 'app1', 'app2', 'db'].forEach(function (x, n) {
                    cmdb('as', x, 'Depends on::Used by');
                    cmdb(x, 'host' + (n + 1), 'Runs on::Runs');
                });
            } else {
                cmdb('api', 'as', 'Receives data from::Sends data to');
            }
            // Extension: each route instance depends on the aircraft assigned to it; the spare has none.
            for (i = 0; i < CsdmQuestAviation.TAILS.length; i++) {
                var tl = CsdmQuestAviation.TAILS[i], route = CsdmQuestAviation.ROUTES[c.assign[tl]];
                if (route) L.push({ from: route, to: tl, type: 'Depends on::Used by (extension)', kind: 'ext' });
            }
            // Reference fields
            ['lmy', 'lmt', 'lmq', 'hcl'].forEach(function (o) { ref('tms', o, 'Published as'); });
            ref('tps', 'aps', 'Published as');
            if (!build) ref('as', 'ep', 'Entry point (Service Mapping)');
            ref('hcl', 'fops', 'Subscribed by', 'subscription');
            for (i = 0; i < CsdmQuestAviation.TAILS.length; i++) ref('dcg', CsdmQuestAviation.TAILS[i], 'Member via CMDB Group query');
        } else if (step === 'cons') {
            rec('bs', 'Canada–West Africa Passenger Travel', 'cmdb_ci_service_business', 'cons', { service_classification: 'Business Service' });
            var fares = [['oy', 'Economy', 'Y'], ['oj', 'Business', 'J'], ['of', 'First', 'F']];
            for (i = 0; i < fares.length; i++) {
                rec(fares[i][0], fares[i][1], 'service_offering', 'cons',
                    { service_classification: 'Business Service', description: 'Fare: CA$' + c.price[fares[i][2]] }, 'off');
                ref('bs', fares[i][0], 'Published as');
                cmdb(fares[i][0], 'r1', 'Depends on::Used by');
                cmdb(fares[i][0], 'r2', 'Depends on::Used by');
                cmdb(fares[i][0], 'r3', 'Depends on::Used by');
            }
            cmdb('cap1', 'bs', 'Provided by::Provides');
            // Shared demo catalog and items (installed with the app, never created per session).
            rec('cat', 'Novarevo Booking (demo)', 'sc_catalog', 'cons', null, 'catalog');
            rec('item1', 'Book YEG→ABV', 'sc_cat_item', 'cons', null, 'item');
            rec('item2', 'Book YYZ→LOS', 'sc_cat_item', 'cons', null, 'item');
            rec('item3', 'Book YQB→ACC', 'sc_cat_item', 'cons', null, 'item');
            ['item1', 'item2', 'item3'].forEach(function (it) { ref('cat', it, 'Catalog contains item'); });
            ['item1', 'item2', 'item3'].forEach(function (it) { ref(it, 'oy', 'Represents offering'); });
        } else if (step === 'port') {
            rec('port', 'Novarevo Service Portfolio', 'spm_service_portfolio', 'port');
            ['bs', 'tms', 'tps'].forEach(function (s) { ref(s, 'port', 'Is part of'); });
        }
        return { records: R, links: L };
    },

    type: 'CsdmQuestAviation'
};
