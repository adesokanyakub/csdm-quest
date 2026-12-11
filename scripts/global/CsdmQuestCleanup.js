/* global Class, GlideRecord, TableUtils, gs */
/*
 * global.CsdmQuestCleanup - deletes CSDM Quest test data (option (a), approved by the instance owner).
 *
 * Lives in the GLOBAL scope because scoped deletes on several CMDB tables are refused
 * (Application Access delete = false). It deletes ONLY records listed in the app's
 * Session Record table (x_1925408_csdmgame_sess_record) for one session, and only when
 * each record proves it belongs to that session:
 *   - its name / short description / group name starts with "<session number> · ", or
 *   - it is a CI whose correlation_id is the session sys_id, or
 *   - it is a many-to-many row that references a record of the same session.
 * Records the platform created automatically for a session record (e.g. the application model that
 * 'Populate Application Model' makes for a business application) are tracked by CsdmQuestApi and pass
 * the same name check. svc_ci_assoc rows pointing at a session CI are removed with that CI.
 * Shared records (Flight Operations group, demo catalog and items) are never deleted.
 * Every delete is verified by reading the record back; anything left is reported.
 *
 * Application Access "Can delete" applies to global scripts too. For a table owned by another
 * app whose "Can delete" is off, the record is RETIRED instead (install_status / operational_status
 * Retired, model status Retired, goal state cancelled, active=false - whichever fields exist) and
 * listed under "retired" in the report; its Session Record row is kept so a later reset can delete
 * it once the setting is switched on. See docs/setup-application-access.md.
 *
 * Callers: scope x_1925408_csdmgame (CsdmQuestApi, daily job) or an admin.
 */
var CsdmQuestCleanup = Class.create();
CsdmQuestCleanup.prototype = {
    APP_SCOPE: 'x_1925408_csdmgame',
    SESSION: 'x_1925408_csdmgame_session',
    REC: 'x_1925408_csdmgame_sess_record',
    LINK: 'x_1925408_csdmgame_sess_link',
    SEP: ' · ',

    DELETABLE: [
        'core_company', 'cmn_location', 'cmn_building', 'cmn_department', 'cmn_value_stream',
        'sn_align_core_product_idea', 'sn_align_core_demand', 'sn_align_core_planning_item',
        'sn_gf_strategy', 'sn_gf_goal', 'sn_gf_goal_target',
        'cmdb_ci_business_process', 'cmdb_ci_business_capability', 'cmdb_ci_business_app',
        'cmdb_ci_information_object', 'cmdb_application_product_model', 'cmdb_hardware_product_model',
        'ast_contract', 'cmdb_ci_sdlc_component',
        'cmdb_ci_service_discovered', 'cmdb_ci_operational_process_service_instance',
        'cmdb_ci_facility_service_instance', 'cmdb_ci_data_service_instance', 'cmdb_ci_query_based_service',
        'cmdb_ci_service_technical', 'cmdb_ci_service_business', 'service_offering', 'spm_service_portfolio',
        'cmdb_group', 'cmdb_group_contains_encoded_query',
        'cmdb_ci_aircraft', 'cmdb_ci_web_server', 'cmdb_ci_app_server_tomcat', 'cmdb_ci_db_postgresql_instance',
        'cmdb_ci_linux_server', 'cmdb_ci_endpoint_http', 'cmdb_ci_api',
        'cmdb_ci_appl', 'cmdb_ci_appl_ai_application', 'cmdb_ci_function_ai', 'cmdb_ci_hvac', 'cmdb_ci_power_eq',
        'cmdb_ci_iot', 'cmdb_ci_service_industry_equipment', 'cmdb_ci_med_diagnostic_imaging', 'cmdb_ci_storage_device',
        'service_subscribe_sys_user_grp', 'sa_m2m_service_entry_point'
    ],
    M2M: ['service_subscribe_sys_user_grp', 'sa_m2m_service_entry_point', 'cmdb_group_contains_encoded_query'],
    LABEL_FIELD: {
        cmdb_group: 'group_name',
        ast_contract: 'short_description',
        sn_align_core_product_idea: 'short_description',
        sn_align_core_demand: 'short_description',
        sn_align_core_planning_item: 'short_description'
    },

    initialize: function () {},

    // Delete every record of a session. Keeps the Game Session row.
    resetSession: function (sessionId) {
        return this._run(sessionId, null);
    },

    // Delete only the records with these game keys (and the links touching them).
    retireKeys: function (sessionId, keys) {
        return this._run(sessionId, keys || []);
    },

    _run: function (sessionId, keys) {
        var report = { sessionId: sessionId, number: '', deleted: [], retired: [], gone: [], shared: [], left: [], relationships: { deleted: 0, left: [] } };
        if (!this._authorised()) { report.error = 'Not authorised'; report.left.push({ error: report.error }); return report; }
        var s = new GlideRecord(this.SESSION);
        if (!s.get(sessionId)) { report.error = 'Session not found'; report.left.push({ error: report.error }); return report; }
        var number = s.getValue('number');
        report.number = number;

        // All targets of this session (for ownership checks on relationships and m2m rows).
        var all = {}, recs = [];
        var sr = new GlideRecord(this.REC);
        sr.addQuery('session', sessionId);
        sr.orderByDesc('sys_created_on');
        sr.query();
        while (sr.next()) {
            var item = { srId: sr.getUniqueValue(), key: sr.getValue('game_key'), table: sr.getValue('target_table'), id: sr.getValue('target_record'), label: sr.getValue('label') };
            if (item.id) all[item.id] = true;
            if (!keys || keys.indexOf(item.key) > -1 || this._m2mOfKeys(item, keys)) recs.push(item);
        }
        var selected = {};
        for (var i = 0; i < recs.length; i++) selected[recs[i].key] = true;

        // 1. CMDB relationships recorded on Session Links that touch the selected keys.
        var lk = new GlideRecord(this.LINK);
        lk.addQuery('session', sessionId);
        lk.query();
        var linkIds = [];
        while (lk.next()) {
            if (keys && !selected[lk.getValue('from_key')] && !selected[lk.getValue('to_key')]) continue;
            linkIds.push(lk.getUniqueValue());
            var relId = lk.getValue('cmdb_relationship');
            if (!relId) continue;
            var rel = new GlideRecord('cmdb_rel_ci');
            if (!rel.get(relId)) continue;
            if (!all[rel.getValue('parent')] && !all[rel.getValue('child')]) {
                report.relationships.left.push({ sysId: relId, reason: 'relationship does not touch this session' });
                continue;
            }
            rel.deleteRecord();
            if (new GlideRecord('cmdb_rel_ci').get(relId)) report.relationships.left.push({ sysId: relId, reason: 'delete refused' });
            else report.relationships.deleted++;
        }

        // 2. Records: many-to-many rows first, then the rest, newest first.
        recs.sort(function (a, b) {
            var am = this.M2M.indexOf(a.table) > -1 ? 0 : 1, bm = this.M2M.indexOf(b.table) > -1 ? 0 : 1;
            return am - bm;
        }.bind(this));
        var clearRows = [];
        var retry = [];
        for (var r = 0; r < recs.length; r++) {
            var it = recs[r];
            var out = { key: it.key, table: it.table, sysId: it.id, label: it.label };
            if (this.DELETABLE.indexOf(it.table) < 0) { report.shared.push(out); clearRows.push(it.srId); continue; }
            var g = new GlideRecord(it.table);
            if (!it.id || !g.get(it.id)) { report.gone.push(out); clearRows.push(it.srId); continue; }
            var why = this._owned(g, it.table, number, sessionId, all);
            if (why) { out.reason = why; report.left.push(out); continue; }
            var policy = this._deletePolicy(it.table);
            if (policy) {
                // Fallback: "Can delete" is off for this table, so retire the record instead (it stays listed).
                var done = this._retire(g, it.table);
                out.reason = policy + (done ? '; retired: ' + done : '; no retire field on this table');
                if (done) report.retired.push(out);
                else report.left.push(out);
                continue;
            }
            if (this._delete(g, it, report)) {
                report.deleted.push(out);
                clearRows.push(it.srId);
            } else {
                retry.push({ it: it, out: out });
            }
        }

        // 2b. Deletes refused because another session record still referenced this one (e.g. a demand's
        //     primary_goal blocks deleting the goal): try again now that the others are gone.
        for (var pass = 0; pass < 2 && retry.length; pass++) {
            var again = [];
            for (var q = 0; q < retry.length; q++) {
                var x = retry[q];
                var g2 = new GlideRecord(x.it.table);
                if (!g2.get(x.it.id)) { report.deleted.push(x.out); clearRows.push(x.it.srId); continue; }
                if (this._delete(g2, x.it, report)) { report.deleted.push(x.out); clearRows.push(x.it.srId); }
                else again.push(x);
            }
            retry = again;
        }
        for (var z = 0; z < retry.length; z++) { retry[z].out.reason = 'delete refused'; report.left.push(retry[z].out); }

        // 3. Any relationship still pointing at a deleted record (platform normally cascades these).
        var gone = [];
        for (var d = 0; d < report.deleted.length; d++) gone.push(report.deleted[d].sysId);
        if (gone.length) {
            var rest = new GlideRecord('cmdb_rel_ci');
            rest.addEncodedQuery('parentIN' + gone.join(',') + '^ORchildIN' + gone.join(','));
            rest.query();
            while (rest.next()) report.relationships.left.push({ sysId: rest.getUniqueValue(), reason: 'still references a deleted record' });
        }

        // 4. Bookkeeping rows of this app for what is gone.
        //    The app's tables only accept deletes from the app scope, so the caller removes these rows.
        report.recordRows = clearRows;
        report.linkRows = report.left.length === 0 ? linkIds : [];
        report.left = report.left.concat(report.relationships.left);
        return report;
    },

    // Deletes one owned record and verifies it. For a CI, first removes the svc_ci_assoc rows the platform
    // derived for it (service <-> CI association rows that point at this session's own CI).
    _delete: function (g, it, report) {
        if (g.isValidField('sys_class_name') && String(new TableUtils(it.table).getTables()).indexOf('cmdb_ci') > -1) {
            var a = new GlideRecord('svc_ci_assoc');
            if (a.isValid()) {
                a.addEncodedQuery('ci_id=' + it.id + '^ORservice_id=' + it.id);
                a.query();
                while (a.next()) {
                    a.deleteRecord();
                    report.derived = (report.derived || 0) + 1;
                }
            }
        }
        g.deleteRecord();
        return !new GlideRecord(it.table).get(it.id);
    },

    // '' when this script may delete from the table; otherwise why not. Application Access "Can delete"
    // applies to every other scope, global included, so tables owned by another app need it switched on.
    _deletePolicy: function (table) {
        this._policy = this._policy || {};
        if (this._policy[table] === undefined) {
            var o = new GlideRecord('sys_db_object');
            var why = '';
            if (o.get('name', table)) {
                var scope = String(o.sys_scope.scope || 'global');
                if (scope !== 'global' && o.getValue('delete_access') != '1') why = 'Can delete is off for ' + table + ' (owned by ' + scope + ')';
            }
            this._policy[table] = why;
        }
        return this._policy[table];
    },

    // Marks a record retired using only fields that exist on it. Returns what was set, or ''.
    _retire: function (g, table) {
        var set = [];
        var isModel = String(new TableUtils(table).getTables()).indexOf('cmdb_model') > -1;
        if (g.isValidField('install_status')) { g.setValue('install_status', 7); set.push('install_status=Retired'); }
        if (g.isValidField('operational_status')) { g.setValue('operational_status', 6); set.push('operational_status=Retired'); }
        if (isModel && g.isValidField('status')) { g.setValue('status', 'Retired'); set.push('status=Retired'); }
        if (table.indexOf('sn_gf_') === 0 && g.isValidField('state')) { g.setValue('state', 'cancelled'); set.push('state=cancelled'); }
        if (g.isValidField('active')) { g.setValue('active', false); set.push('active=false'); }
        if (!set.length) return '';
        g.update();
        var chk = new GlideRecord(table);
        if (!chk.get(g.getUniqueValue())) return '';
        if (chk.isValidField('install_status') && chk.getValue('install_status') != '7') return '';
        if (chk.isValidField('active') && set.join().indexOf('active=false') > -1 && chk.getValue('active') == '1') return '';
        return set.join(', ');
    },

    // Many-to-many rows made by a reference link are labelled "<from> > <to> (<type>)" by CsdmQuestApi;
    // retiring either end retires the row too. Records the platform created automatically for a session
    // record (key "auto:...", label "<key> > <field> (auto)") go with that record.
    _m2mOfKeys: function (item, keys) {
        if (item.key.indexOf('m2m:') !== 0 && item.key.indexOf('auto:') !== 0) return false;
        var m = /^(.+?) > (.+?) \(/.exec(item.label || '');
        return !!m && (keys.indexOf(m[1]) > -1 || keys.indexOf(m[2]) > -1);
    },

    // Returns '' when the record provably belongs to the session, otherwise the reason.
    _owned: function (g, table, number, sessionId, all) {
        if (this.M2M.indexOf(table) > -1) {
            var els = g.getFields();
            for (var i = 0; i < els.size(); i++) {
                var e = els.get(i);
                if (e.getED().getInternalType() == 'reference' && all[String(e)]) return '';
            }
            return 'm2m row does not reference this session';
        }
        var lf = this.LABEL_FIELD[table] || (g.isValidField('name') ? 'name' : 'short_description');
        var label = String(g.getValue(lf) || '');
        if (label.indexOf(number + this.SEP) === 0) return '';
        if (g.isValidField('correlation_id') && g.getValue('correlation_id') == sessionId) return '';
        return 'ownership check failed (' + lf + ' = "' + label.substring(0, 60) + '")';
    },

    _authorised: function () {
        var caller = String(gs.getCallerScopeName() || '');
        if (caller === this.APP_SCOPE) return true;
        return gs.hasRole('admin');
    },

    type: 'CsdmQuestCleanup'
};
