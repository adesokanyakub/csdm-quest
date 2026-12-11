/* global Class, GlideRecord, GlideDateTime, GlideTableHierarchy, gs, CsdmQuestAviation */
/*
 * CSDM Quest server API (scope x_1925408_csdmgame).
 *
 * Public methods (called from the AI Experience widget server script and the daily cleanup job):
 *   startSession(industry)
 *   createRecords(sessionId, records[])
 *   createLinks(sessionId, links[])
 *   completeSession(sessionId, summary)
 *   getLeaderboard()
 *   resetSession(sessionId)
 *   retireRecords(sessionId, keys[])   - retire chosen keys (admin / support use)
 *   dailyCleanup()                     - scheduled job
 *
 * Every write is limited to the allow-listed tables below. Deletes are delegated to the
 * global Script Include global.CsdmQuestCleanup (option (a) approved by the owner), which
 * only deletes records listed in this app's Session Record table.
 */
var CsdmQuestApi = Class.create();

CsdmQuestApi.SESSION = 'x_1925408_csdmgame_session';
CsdmQuestApi.REC = 'x_1925408_csdmgame_sess_record';
CsdmQuestApi.LINK = 'x_1925408_csdmgame_sess_link';
CsdmQuestApi.SEP = ' · ';

// Tables the game may create records in (PDI names). Anything else is rejected.
CsdmQuestApi.WRITABLE = [
    // Foundation / common data
    'core_company', 'cmn_location', 'cmn_building', 'cmn_department', 'cmn_value_stream',
    // Ideation & strategy
    'sn_align_core_product_idea', 'sn_align_core_demand', 'sn_align_core_planning_item',
    'sn_gf_strategy', 'sn_gf_goal', 'sn_gf_goal_target',
    // Design & planning
    'cmdb_ci_business_process', 'cmdb_ci_business_capability', 'cmdb_ci_business_app',
    'cmdb_ci_information_object', 'cmdb_application_product_model', 'cmdb_hardware_product_model',
    'ast_contract',
    // Build
    'cmdb_ci_sdlc_component',
    // Service instances, services, offerings, portfolio
    'cmdb_ci_service_discovered', 'cmdb_ci_operational_process_service_instance',
    'cmdb_ci_facility_service_instance', 'cmdb_ci_data_service_instance', 'cmdb_ci_query_based_service',
    'cmdb_ci_service_technical', 'cmdb_ci_service_business', 'service_offering', 'spm_service_portfolio',
    // CMDB group (query-based service membership) and its query rows
    'cmdb_group', 'cmdb_group_contains_encoded_query',
    // Aviation CIs
    'cmdb_ci_aircraft', 'cmdb_ci_web_server', 'cmdb_ci_app_server_tomcat', 'cmdb_ci_db_postgresql_instance',
    'cmdb_ci_linux_server', 'cmdb_ci_endpoint_http', 'cmdb_ci_api',
    // Hospitality / Health CIs (later phases)
    'cmdb_ci_appl', 'cmdb_ci_appl_ai_application', 'cmdb_ci_function_ai', 'cmdb_ci_hvac', 'cmdb_ci_power_eq',
    'cmdb_ci_iot', 'cmdb_ci_service_industry_equipment', 'cmdb_ci_med_diagnostic_imaging', 'cmdb_ci_storage_device',
    // Many-to-many rows created by reference links
    'service_subscribe_sys_user_grp', 'sa_m2m_service_entry_point'
];

// Shared, one-time records: never created or deleted by a session, only looked up by exact name.
CsdmQuestApi.SHARED = { sys_user_group: 'name', sc_catalog: 'title', sc_cat_item: 'name' };

// Existing reference data a field value may name instead of giving a sys_id (table: field matched).
CsdmQuestApi.LOOKUP = { apm_application_category: 'name' };

// Field that carries "<session number> · " on tables without the usual name field.
CsdmQuestApi.LABEL_FIELD = {
    cmdb_group: 'group_name',
    ast_contract: 'short_description',
    sn_align_core_product_idea: 'short_description',
    sn_align_core_demand: 'short_description',
    sn_align_core_planning_item: 'short_description'
};

// Prototype domain ids -> Session Record domain choice values.
CsdmQuestApi.DOMAINS = {
    found: 'foundation', foundation: 'foundation',
    idea: 'ideation', ideation: 'ideation',
    design: 'design',
    build: 'build',
    deliv: 'delivery', delivery: 'delivery',
    cons: 'consumption', consumption: 'consumption',
    port: 'portfolio', portfolio: 'portfolio'
};

CsdmQuestApi.LINK_KINDS = { cmdb: 'cmdb', reference: 'reference', ref: 'reference', map: 'map', extension: 'extension', ext: 'extension' };

// "reference" links: real reference fields found in the PDI dictionary (holder.field -> other).
CsdmQuestApi.REF_RULES = [
    { holder: 'service_offering', field: 'parent', other: 'cmdb_ci_service' },                // Published as
    { holder: 'cmdb_ci_service', field: 'spm_service_portfolio', other: 'spm_service_portfolio' }, // Is part of
    { holder: 'service_offering', field: 'spm_service_portfolio', other: 'spm_service_portfolio' },
    { holder: 'sn_align_core_planning_item', field: 'primary_goal', other: 'sn_gf_goal' },     // Aligned to goal
    { holder: 'sn_gf_goal_target', field: 'goal', other: 'sn_gf_core_goal' },                   // Measured by target
    { holder: 'sn_gf_goal', field: 'strategy', other: 'sn_gf_strategy' },                       // Goal serves priority
    { holder: 'cmdb_ci_query_based_service', field: 'cmdb_group', other: 'cmdb_group' },        // CMDB Group
    { holder: 'cmdb_ci', field: 'model_id', other: 'cmdb_model' }                               // model_id
];

// "reference" links that are stored as a many-to-many row.
CsdmQuestApi.M2M_RULES = [
    { table: 'sa_m2m_service_entry_point', a: 'cmdb_ci_service', aField: 'cmdb_ci_service', b: 'cmdb_ci_endpoint', bField: 'cmdb_ci_endpoint' },
    { table: 'service_subscribe_sys_user_grp', a: 'service_offering', aField: 'service_offering', b: 'sys_user_group', bField: 'sys_user_group' }
];

CsdmQuestApi._has = function (o, k) {
    return Object.prototype.hasOwnProperty.call(o, k);
};

CsdmQuestApi.prototype = {
    initialize: function () {
        this._hier = {};
        this._step = ''; // domain step being cleared (stamped on session record and link rows)
        // Platform domain (domain separation) that game data is created in; '' = the user's own domain.
        this._gameDomain = String(gs.getProperty('x_1925408_csdmgame.domain', '') || '');
    },

    /* ------------------------------------------------------------------ sessions */

    startSession: function (industry) {
        industry = String(industry || '');
        if (['aviation', 'hospitality', 'health'].indexOf(industry) < 0) return this._err('Unknown industry: ' + industry);
        var s = new GlideRecord(CsdmQuestApi.SESSION);
        s.initialize();
        s.setValue('player', gs.getUserID());
        s.setValue('industry', industry);
        s.setValue('status', 'in_progress');
        s.setValue('started', new GlideDateTime());
        this._stamp(s);
        var id = s.insert();
        if (!id) return this._err('Could not create the game session');
        s.get(id);
        return { ok: true, sessionId: id, number: s.getValue('number'), prefix: s.getValue('number') + CsdmQuestApi.SEP };
    },

    completeSession: function (sessionId, summary) {
        var s = this._session(sessionId);
        if (!s) return this._err('Session not found');
        summary = summary || {};
        if (s.getValue('status') === 'complete') return { ok: true, sessionId: sessionId, number: s.getValue('number'), already: true };
        if (s.getValue('status') !== 'in_progress') return this._err('Session is ' + s.getValue('status'));
        var name = String(summary.displayName || '').replace(/\s+/g, ' ').trim().substring(0, 40);
        if (name) s.setValue('display_name', name);
        s.setValue('xp', this._int(summary.xp, 0));
        s.setValue('max_xp', this._int(summary.maxXp, 0));
        s.setValue('stars', Math.max(0, Math.min(3, this._int(summary.stars, 0))));
        this._setNum(s, 'capital', summary.capital);
        this._setNum(s, 'run_cost', summary.runCost);
        this._setNum(s, 'revenue', summary.revenue);
        this._setNum(s, 'outage_cost', summary.outageCost);
        if (summary.choices !== undefined) {
            var c = typeof summary.choices === 'string' ? summary.choices : JSON.stringify(summary.choices);
            if (c.length > 4000) return this._err('Choices JSON is longer than 4000 characters');
            s.setValue('choices', c);
        }
        s.setValue('status', 'complete');
        s.setValue('completed', new GlideDateTime());
        s.update();
        return { ok: true, sessionId: sessionId, number: s.getValue('number') };
    },

    getLeaderboard: function () {
        var me = gs.getUserID();
        var rows = [];
        var s = new GlideRecord(CsdmQuestApi.SESSION);
        s.addQuery('status', 'complete');
        s.orderByDesc('xp');
        s.orderBy('completed');
        s.setLimit(20);
        s.query();
        while (s.next()) {
            rows.push({
                rank: rows.length + 1,
                sessionId: s.getUniqueValue(),
                number: s.getValue('number'),
                displayName: s.getValue('display_name') || 'Anonymous',
                industry: s.getValue('industry'),
                xp: this._int(s.getValue('xp'), 0),
                maxXp: this._int(s.getValue('max_xp'), 0),
                stars: this._int(s.getValue('stars'), 0),
                completed: s.getValue('completed'),
                isMe: s.getValue('player') === me
            });
        }
        return { ok: true, rows: rows };
    },

    resetSession: function (sessionId) {
        var s = this._session(sessionId);
        if (!s) return this._err('Session not found');
        var report = this._cleanup(s.getUniqueValue(), null);
        // A completed session keeps its status so it stays on the leaderboard.
        if (s.getValue('status') === 'in_progress') {
            s.setValue('status', 'reset');
            s.update();
        }
        report.ok = !report.error && report.left.length === 0;
        report.status = s.getValue('status');
        return report;
    },

    retireRecords: function (sessionId, keys) {
        var s = this._session(sessionId);
        if (!s) return this._err('Session not found');
        if (!keys || !keys.length) return { ok: true, deleted: [], left: [] };
        var report = this._cleanup(s.getUniqueValue(), keys);
        report.ok = !report.error && report.left.length === 0;
        return report;
    },

    // Scheduled: reset in-progress sessions older than 24 h, clean records of completed sessions older than 7 days.
    dailyCleanup: function () {
        var out = { inProgress: 0, complete: 0, retired: 0, left: 0 };
        var dayAgo = new GlideDateTime();
        dayAgo.addSeconds(-24 * 3600);
        var weekAgo = new GlideDateTime();
        weekAgo.addSeconds(-7 * 24 * 3600);

        var s = new GlideRecord(CsdmQuestApi.SESSION);
        s.addQuery('status', 'in_progress');
        s.addQuery('started', '<', dayAgo);
        s.setLimit(200);
        s.query();
        while (s.next()) {
            var r1 = this._cleanup(s.getUniqueValue(), null);
            out.left += r1.left.length;
            out.retired += (r1.retired || []).length;
            s.setValue('status', 'reset');
            s.update();
            out.inProgress++;
        }

        var c = new GlideRecord(CsdmQuestApi.SESSION);
        c.addQuery('status', 'complete');
        c.addQuery('completed', '<', weekAgo);
        c.setLimit(200);
        c.query();
        while (c.next()) {
            if (!this._hasRecords(c.getUniqueValue())) continue;
            var r2 = this._cleanup(c.getUniqueValue(), null);
            out.left += r2.left.length;
            out.retired += (r2.retired || []).length;
            out.complete++;
        }
        gs.info('CSDM Quest daily cleanup: ' + JSON.stringify(out));
        return out;
    },

    /* ------------------------------------------------------------------ record map */

    // Creates what the session's industry produces when a domain step is cleared (aviation).
    // step: found | idea | design | build | deliv | cons | port. choices: see CsdmQuestAviation.
    // Clearing a step again (the player went Back and may have chosen differently) first retires everything
    // this step and every later step made, so nothing from the old choices is left: the later steps are
    // built again when the player clears them.
    clearStep: function (sessionId, step, choices) {
        var s = this._session(sessionId);
        if (!s) return this._err('Session not found');
        if (s.getValue('status') !== 'in_progress') return this._err('Session is ' + s.getValue('status'));
        if (s.getValue('industry') !== 'aviation') return this._err('No record map for industry ' + s.getValue('industry'));
        step = String(step || '');
        if (CsdmQuestAviation.STEPS.indexOf(step) < 0) return this._err('Unknown step: ' + step);
        var map = new CsdmQuestAviation();
        var c = map.normalise(choices).choices;
        var miss = map.missing(step, c);
        if (miss.length) return this._err('Missing choices for ' + step + ': ' + miss.join(', '));
        var plan = map.plan(step, c, s.getValue('number'));
        var old = this._retireFromStep(s, CsdmQuestAviation.STEPS.slice(CsdmQuestAviation.STEPS.indexOf(step)));
        this._step = step;
        try {
            var r = this.createRecords(sessionId, plan.records);
            if (r.ok === false && !r.results) return r;
            var l = this.createLinks(sessionId, plan.links);
            if (l.ok === false && !l.results) return l;
        } finally {
            this._step = '';
        }
        return {
            ok: r.ok && l.ok && old.left.length === 0, step: step, note: plan.note || '',
            records: r.results, links: l.results, retired: old.keys, retireLeft: old.left
        };
    },

    // Retires what the given steps made for this session (records, their CMDB relationships and m2m rows, the
    // session's own link rows), and clears reference fields that earlier steps' records hold to them.
    _retireFromStep: function (s, steps) {
        var sessionId = s.getUniqueValue();
        var out = { keys: [], left: [] };
        var sr = new GlideRecord(CsdmQuestApi.REC);
        sr.addQuery('session', sessionId);
        sr.addQuery('game_step', 'IN', steps.join(','));
        sr.query();
        var gone = {};
        while (sr.next()) {
            out.keys.push(sr.getValue('game_key'));
            gone[sr.getValue('target_record')] = true;
        }

        var lk = new GlideRecord(CsdmQuestApi.LINK);
        lk.addQuery('session', sessionId);
        lk.addQuery('game_step', 'IN', steps.join(','));
        lk.query();
        var links = [];
        while (lk.next()) {
            links.push({ id: lk.getUniqueValue(), from: lk.getValue('from_key'), to: lk.getValue('to_key'), kind: lk.getValue('link_kind'), note: lk.getValue('note') || '', rel: lk.getValue('cmdb_relationship') });
        }
        if (!out.keys.length && !links.length) return out;

        // Reference fields: "field <table>.<field>" in the link note names the field that was set.
        for (var i = 0; i < links.length; i++) {
            var m = links[i].kind === 'reference' && /field ([a-z0-9_]+)\.([a-z0-9_]+)/.exec(links[i].note);
            if (!m) continue;
            var ends = [this._sessionRecord(sessionId, links[i].from), this._sessionRecord(sessionId, links[i].to)];
            for (var e = 0; e < 2; e++) {
                var holder = ends[e];
                if (!holder || gone[holder.getValue('target_record')] || holder.getValue('target_table') !== m[1]) continue;
                var g = new GlideRecord(m[1]);
                if (!g.get(holder.getValue('target_record')) || !g.isValidField(m[2]) || !gone[g.getValue(m[2])]) continue;
                g.setValue(m[2], '');
                g.update();
            }
        }

        if (out.keys.length) {
            var report = this._cleanup(sessionId, out.keys);
            out.left = report.left || [];
            // Can delete is off for a table: the record was retired, not deleted. Move its row out of the way
            // (reset still finds it) so the step creates a fresh record instead of reusing the retired one.
            var retired = report.retired || [];
            for (var k = 0; k < retired.length; k++) {
                var rr = this._sessionRecord(sessionId, retired[k].key);
                if (!rr) continue;
                rr.setValue('game_key', 'retired:' + this._hash(retired[k].key + '|' + retired[k].sysId));
                rr.setValue('game_step', '');
                rr.update();
            }
        }
        // Link rows the cleanup did not remove (both ends made by earlier steps, e.g. map-only links).
        for (var j = 0; j < links.length; j++) {
            var row = new GlideRecord(CsdmQuestApi.LINK);
            if (!row.get(links[j].id)) continue;
            var relId = row.getValue('cmdb_relationship');
            if (relId && new GlideRecord('cmdb_rel_ci').get(relId)) {
                out.left.push({ key: links[j].from + ' > ' + links[j].to, table: 'cmdb_rel_ci', sysId: relId, reason: 'relationship not removed' });
                continue;
            }
            row.deleteRecord();
        }
        return out;
    },

    /* ------------------------------------------------------------------ records */

    createRecords: function (sessionId, records) {
        var s = this._session(sessionId);
        if (!s) return this._err('Session not found');
        if (s.getValue('status') !== 'in_progress') return this._err('Session is ' + s.getValue('status'));
        var results = [];
        var list = records || [];
        for (var i = 0; i < list.length; i++) {
            try {
                results.push(this._createRecord(s, list[i] || {}));
            } catch (e) {
                results.push({ key: list[i] && list[i].key, status: 'error', error: String(e.message || e) });
            }
        }
        return { ok: this._allOk(results), results: results };
    },

    _createRecord: function (s, r) {
        var key = String(r.key || '');
        var table = String(r.table || '');
        if (!key || key.length > 40) return { key: key, status: 'rejected', error: 'Key must be 1-40 characters' };
        var shared = CsdmQuestApi._has(CsdmQuestApi.SHARED, table);
        if (!shared && CsdmQuestApi.WRITABLE.indexOf(table) < 0) return { key: key, table: table, status: 'rejected', error: 'Table not allowed: ' + table };
        var label = String(r.label || '').substring(0, 200);
        var domain = CsdmQuestApi.DOMAINS[r.domain] || '';
        var sessionId = s.getUniqueValue();
        var number = s.getValue('number');

        var sr = this._sessionRecord(sessionId, key);
        if (sr && sr.getValue('target_table') !== table) {
            // The player went Back and chose differently: retire the old record first.
            this._cleanup(sessionId, [key]);
            sr = this._sessionRecord(sessionId, key);
        }

        if (shared) {
            var sg = new GlideRecord(table);
            if (!sg.get(CsdmQuestApi.SHARED[table], label)) return { key: key, table: table, status: 'error', error: 'Shared record not found: ' + label };
            this._saveSessionRecord(sr, sessionId, key, table, sg.getUniqueValue(), domain, label, r.kind);
            return { key: key, table: table, sysId: sg.getUniqueValue(), status: 'shared' };
        }

        var gr = new GlideRecord(table);
        var existing = sr && sr.getValue('target_record') && gr.get(sr.getValue('target_record'));
        if (!existing) gr.initialize();

        var labelField = this._labelField(gr, table);
        if (labelField) gr.setValue(labelField, number + CsdmQuestApi.SEP + label);
        if (this._isCi(table)) gr.setValue('correlation_id', sessionId);

        var bad = this._applyFields(gr, table, r.fields || {}, sessionId, labelField);
        if (bad) return { key: key, table: table, status: 'rejected', error: bad };

        var id;
        if (existing) {
            gr.update();
            id = gr.getUniqueValue();
        } else {
            this._stamp(gr);
            id = gr.insert();
            if (!id) return { key: key, table: table, status: 'error', error: 'Insert refused: ' + (gr.getLastErrorMessage() || 'no message') };
        }
        this._saveSessionRecord(sr, sessionId, key, table, id, domain, label, r.kind);
        var res = { key: key, table: table, sysId: id, status: existing ? 'exists' : 'created' };
        if (!existing) {
            var auto = this._trackAutoModel(sessionId, number, key, table, id, domain);
            if (auto) res.auto = auto;
        }
        return res;
    },

    // Some inserts make the platform create a product model too (APM 'Populate Application Model' does it for
    // a business application) and set model_id to it. When that model carries this session's name prefix and
    // is not already a session record, list it so reset deletes it, and put it in the game domain.
    _trackAutoModel: function (sessionId, number, key, table, id, domain) {
        var rec = new GlideRecord(table);
        if (!rec.get(id) || !rec.isValidField('model_id') || !rec.getValue('model_id')) return '';
        var mid = rec.getValue('model_id');
        var known = new GlideRecord(CsdmQuestApi.REC);
        known.addQuery('session', sessionId);
        known.addQuery('target_record', mid);
        known.setLimit(1);
        known.query();
        if (known.hasNext()) return '';
        var models = ['cmdb_application_product_model', 'cmdb_hardware_product_model'];
        for (var i = 0; i < models.length; i++) {
            var m = new GlideRecord(models[i]);
            if (!m.get(mid)) continue;
            if (m.getValue('sys_class_name') !== models[i]) continue;
            if (String(m.getValue('name') || '').indexOf(number + CsdmQuestApi.SEP) !== 0) return '';
            if (this._gameDomain && m.isValidField('sys_domain') && m.getValue('sys_domain') !== this._gameDomain) {
                m.setValue('sys_domain', this._gameDomain);
                m.update();
            }
            var akey = 'auto:' + this._hash(key + '|model_id');
            this._saveSessionRecord(this._sessionRecord(sessionId, akey), sessionId, akey, models[i], mid, domain, key + ' > model_id (auto)', 'auto');
            return models[i];
        }
        return '';
    },

    // Values: plain strings, "@key" for the sys_id of another record of this session, or
    // { lookup: '<table>', value: '<name>' } for an existing record found by name (tables in LOOKUP only).
    _applyFields: function (gr, table, fields, sessionId, labelField) {
        for (var f in fields) {
            if (!CsdmQuestApi._has(fields, f)) continue;
            if (!/^[a-z0-9_]+$/.test(f) || f.indexOf('sys_') === 0 || f === 'correlation_id' || f === labelField)
                return 'Field not allowed: ' + f;
            if (!gr.isValidField(f)) return 'Unknown field ' + table + '.' + f;
            var v = fields[f];
            if (v && typeof v === 'object' && v.lookup) {
                var lf = CsdmQuestApi.LOOKUP[v.lookup];
                if (!lf) return 'Lookup table not allowed: ' + v.lookup;
                var lg = new GlideRecord(v.lookup);
                if (!lg.get(lf, String(v.value || ''))) return 'Not found on this instance: ' + v.lookup + ' ' + lf + '=' + v.value;
                v = lg.getUniqueValue();
            } else if (typeof v === 'string' && v.charAt(0) === '@') {
                var ref = this._sessionRecord(sessionId, v.substring(1));
                if (!ref) return 'Unknown record key ' + v + ' for ' + f;
                v = ref.getValue('target_record');
            } else if (typeof v === 'string' && v.indexOf('{@') > -1) {
                // "{@key}" inside a longer value (e.g. an encoded query) becomes that record's sys_id.
                var unknown = '';
                var self = this;
                v = v.replace(/\{@([a-zA-Z0-9_:-]+)\}/g, function (m, k) {
                    var rr = self._sessionRecord(sessionId, k);
                    if (!rr) { unknown = k; return ''; }
                    return rr.getValue('target_record');
                });
                if (unknown) return 'Unknown record key @' + unknown + ' for ' + f;
            }
            gr.setValue(f, v === null || v === undefined ? '' : String(v).substring(0, 4000));
        }
        return '';
    },

    /* ------------------------------------------------------------------ links */

    createLinks: function (sessionId, links) {
        var s = this._session(sessionId);
        if (!s) return this._err('Session not found');
        if (s.getValue('status') !== 'in_progress') return this._err('Session is ' + s.getValue('status'));
        var results = [];
        var list = links || [];
        for (var i = 0; i < list.length; i++) {
            try {
                results.push(this._createLink(s, list[i] || {}));
            } catch (e) {
                results.push({ from: list[i] && list[i].from, to: list[i] && list[i].to, status: 'error', error: String(e.message || e) });
            }
        }
        return { ok: this._allOk(results), results: results };
    },

    _createLink: function (s, l) {
        var sessionId = s.getUniqueValue();
        var from = String(l.from || ''), to = String(l.to || ''), type = String(l.type || '').substring(0, 120);
        var kind = CsdmQuestApi.LINK_KINDS[l.kind];
        var res = { from: from, to: to, type: type, kind: kind };
        if (!from || !to || !type || !kind) { res.status = 'rejected'; res.error = 'from, to, type and a valid kind are required'; return res; }

        var link = new GlideRecord(CsdmQuestApi.LINK);
        link.addQuery('session', sessionId);
        link.addQuery('from_key', from);
        link.addQuery('to_key', to);
        link.addQuery('link_type', type);
        link.setLimit(1);
        link.query();
        if (link.next()) {
            res.status = 'exists';
            res.note = link.getValue('note') || '';
            res.relId = link.getValue('cmdb_relationship') || '';
            return res;
        }

        var note = l.note ? String(l.note).substring(0, 200) : '';
        var relId = '';
        if (kind !== 'map') {
            // Not stored, so the client can send it again once both records exist.
            var a = this._sessionRecord(sessionId, from), b = this._sessionRecord(sessionId, to);
            if (!a || !b) { res.status = 'rejected'; res.error = 'Unknown record key'; return res; }
        }
        if (kind === 'cmdb' || kind === 'extension') {
            if (!this._isCi(a.getValue('target_table')) || !this._isCi(b.getValue('target_table'))) {
                note = this._join(note, 'not a CI: map only');
            } else {
                var relType = type.replace(/\s*\(extension\)\s*$/, '');
                var t = new GlideRecord('cmdb_rel_type');
                if (!t.get('name', relType)) {
                    note = this._join(note, 'missing relationship type');
                } else {
                    relId = this._relationship(a.getValue('target_record'), b.getValue('target_record'), t.getUniqueValue());
                    if (!relId) note = this._join(note, 'relationship insert refused');
                }
            }
        } else if (kind === 'reference') {
            note = this._join(note, this._reference(sessionId, from, to, type, l.field));
        }

        link.initialize();
        link.setValue('session', sessionId);
        link.setValue('from_key', from);
        link.setValue('to_key', to);
        link.setValue('link_type', type);
        link.setValue('link_kind', kind);
        if (relId) link.setValue('cmdb_relationship', relId);
        link.setValue('note', note);
        if (this._step) link.setValue('game_step', this._step);
        this._stamp(link);
        link.insert();
        res.status = 'created';
        res.note = note;
        res.relId = relId;
        return res;
    },

    _relationship: function (parent, child, typeId) {
        var r = new GlideRecord('cmdb_rel_ci');
        r.addQuery('parent', parent);
        r.addQuery('child', child);
        r.addQuery('type', typeId);
        r.setLimit(1);
        r.query();
        if (r.next()) return r.getUniqueValue();
        r.initialize();
        r.setValue('parent', parent);
        r.setValue('child', child);
        r.setValue('type', typeId);
        this._stamp(r);
        return r.insert() || '';
    },

    // Returns the note to store on the Session Link.
    _reference: function (sessionId, from, to, type, explicitField) {
        var a = this._sessionRecord(sessionId, from), b = this._sessionRecord(sessionId, to);
        if (!a || !b) return 'record key not found: map only';
        var ends = [
            { sr: a, table: a.getValue('target_table'), id: a.getValue('target_record'), owned: !CsdmQuestApi._has(CsdmQuestApi.SHARED, a.getValue('target_table')) },
            { sr: b, table: b.getValue('target_table'), id: b.getValue('target_record'), owned: !CsdmQuestApi._has(CsdmQuestApi.SHARED, b.getValue('target_table')) }
        ];

        // 1. A field named by the caller: "from.<field>" or "to.<field>".
        if (explicitField) {
            var m = /^(from|to)\.([a-z0-9_]+)$/.exec(String(explicitField));
            if (!m) return 'bad field spec ' + explicitField + ': map only';
            var h = m[1] === 'from' ? ends[0] : ends[1], o = m[1] === 'from' ? ends[1] : ends[0];
            return this._setRef(h, o, m[2]) || 'field ' + m[2] + ' not usable: map only';
        }

        // 2. A known reference field from the PDI dictionary, either direction.
        var pairs = [[ends[0], ends[1]], [ends[1], ends[0]]];
        for (var i = 0; i < CsdmQuestApi.REF_RULES.length; i++) {
            var rule = CsdmQuestApi.REF_RULES[i];
            for (var p = 0; p < pairs.length; p++) {
                var holder = pairs[p][0], other = pairs[p][1];
                if (this._extends(holder.table, rule.holder) && this._extends(other.table, rule.other) && holder.table !== other.table) {
                    var done = this._setRef(holder, other, rule.field);
                    if (done) return done;
                }
            }
        }

        // 3. A many-to-many table.
        for (var j = 0; j < CsdmQuestApi.M2M_RULES.length; j++) {
            var mr = CsdmQuestApi.M2M_RULES[j];
            for (var q = 0; q < pairs.length; q++) {
                var x = pairs[q][0], y = pairs[q][1];
                if (this._extends(x.table, mr.a) && this._extends(y.table, mr.b)) {
                    return this._m2m(sessionId, mr, x, y, from, to, type, a.getValue('domain'));
                }
            }
        }
        return 'no reference field: map only';
    },

    _setRef: function (holder, other, field) {
        if (!holder.owned) return '';
        var g = new GlideRecord(holder.table);
        if (!g.get(holder.id) || !g.isValidField(field)) return '';
        var refTable = g.getElement(field).getReferenceTable();
        if (!refTable || !this._extends(other.table, refTable)) return '';
        g.setValue(field, other.id);
        g.update();
        return 'field ' + holder.table + '.' + field;
    },

    _m2m: function (sessionId, rule, x, y, from, to, type, domain) {
        var g = new GlideRecord(rule.table);
        g.addQuery(rule.aField, x.id);
        g.addQuery(rule.bField, y.id);
        g.setLimit(1);
        g.query();
        var id;
        if (g.next()) {
            id = g.getUniqueValue();
        } else {
            g.initialize();
            g.setValue(rule.aField, x.id);
            g.setValue(rule.bField, y.id);
            this._stamp(g);
            id = g.insert();
            if (!id) return 'm2m insert refused on ' + rule.table + ': map only';
        }
        var key = 'm2m:' + this._hash(from + '|' + to + '|' + type);
        this._saveSessionRecord(this._sessionRecord(sessionId, key), sessionId, key, rule.table, id, domain, from + ' > ' + to + ' (' + type + ')', 'm2m');
        return 'row ' + rule.table;
    },

    /* ------------------------------------------------------------------ helpers */

    // Deletes the session's target records through global.CsdmQuestCleanup, then removes this
    // app's own bookkeeping rows (only the app scope may delete them).
    _cleanup: function (sessionId, keys) {
        var c = new global.CsdmQuestCleanup();
        var report = keys ? c.retireKeys(sessionId, keys) : c.resetSession(sessionId);
        this._deleteRows(CsdmQuestApi.REC, report.recordRows || []);
        this._deleteRows(CsdmQuestApi.LINK, report.linkRows || []);
        delete report.recordRows;
        delete report.linkRows;
        return report;
    },

    _deleteRows: function (table, ids) {
        for (var i = 0; i < ids.length; i++) {
            var g = new GlideRecord(table);
            if (g.get(ids[i])) g.deleteRecord();
        }
    },

    _session: function (sessionId) {
        if (!sessionId) return null;
        var s = new GlideRecord(CsdmQuestApi.SESSION);
        if (!s.get(String(sessionId))) return null;
        if (s.getValue('player') !== gs.getUserID() && !gs.hasRole('admin')) return null;
        return s;
    },

    _sessionRecord: function (sessionId, key) {
        var sr = new GlideRecord(CsdmQuestApi.REC);
        sr.addQuery('session', sessionId);
        sr.addQuery('game_key', key);
        sr.setLimit(1);
        sr.query();
        return sr.next() ? sr : null;
    },

    _saveSessionRecord: function (sr, sessionId, key, table, id, domain, label, kind) {
        var isNew = !sr;
        if (isNew) {
            sr = new GlideRecord(CsdmQuestApi.REC);
            sr.initialize();
            sr.setValue('session', sessionId);
            sr.setValue('game_key', key);
        }
        sr.setValue('target_table', table);
        sr.setValue('target_record', id);
        if (domain) sr.setValue('domain', domain);
        sr.setValue('label', label);
        sr.setValue('kind', String(kind || '').substring(0, 40));
        if (this._step) sr.setValue('game_step', this._step);
        if (isNew) {
            this._stamp(sr);
            sr.insert();
        } else {
            sr.update();
        }
    },

    // Domain separation: new game rows go into the domain set in property x_1925408_csdmgame.domain,
    // whichever domain the caller is in. Tables without sys_domain are left alone.
    _stamp: function (gr) {
        if (this._gameDomain && gr.isValidField('sys_domain')) gr.setValue('sys_domain', this._gameDomain);
    },

    _hasRecords: function (sessionId) {
        var sr = new GlideRecord(CsdmQuestApi.REC);
        sr.addQuery('session', sessionId);
        sr.setLimit(1);
        sr.query();
        return sr.hasNext();
    },

    _labelField: function (gr, table) {
        if (CsdmQuestApi.LABEL_FIELD[table]) return CsdmQuestApi.LABEL_FIELD[table];
        if (gr.isValidField('name')) return 'name';
        if (gr.isValidField('short_description')) return 'short_description';
        return '';
    },

    _tables: function (table) {
        if (!this._hier[table]) {
            var t = new GlideTableHierarchy(table).getTables();
            var a = [];
            for (var i = 0; i < t.length; i++) a.push(String(t[i]));
            this._hier[table] = a;
        }
        return this._hier[table];
    },

    _extends: function (table, base) {
        return this._tables(table).indexOf(base) > -1;
    },

    _isCi: function (table) {
        return this._extends(table, 'cmdb_ci');
    },

    _hash: function (str) {
        var h = 5381;
        for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
        return (h >>> 0).toString(16);
    },

    _join: function (a, b) {
        return a && b ? a + '; ' + b : a || b || '';
    },

    _int: function (v, d) {
        var n = parseInt(v, 10);
        return isNaN(n) ? d : n;
    },

    _setNum: function (gr, field, v) {
        if (v === undefined || v === null || v === '') return;
        var n = parseFloat(v);
        if (!isNaN(n)) gr.setValue(field, n);
    },

    _allOk: function (results) {
        for (var i = 0; i < results.length; i++) if (results[i].status === 'error' || results[i].status === 'rejected') return false;
        return true;
    },

    _err: function (msg) {
        return { ok: false, error: msg };
    },

    type: 'CsdmQuestApi'
};
