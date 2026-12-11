# CSDM Quest setup: let reset delete records on tables owned by other apps

**Who does this:** an instance admin, once per instance, before players start. The app never changes these settings itself.

**Why:** "Reset my records", "Play again" and the daily cleanup delete each session's records through the global Script Include `global.CsdmQuestCleanup`. The **Can delete** setting under a table's Application Access also applies to global scripts. On the tables below, the setting is off by default and each table belongs to another application, so the platform refuses the delete with:

> Security restricted: Delete operation against '&lt;table&gt;' from scope 'rhino.global' has been refused due to the table's cross-scope access policy

**If you skip this step,** the game still works. On these tables, reset **retires** the records instead of deleting them and lists them under `retired` in the reset report (see "Fallback" below).

## The change

Make this change on each of the 12 tables:

1. Go to **System Definition > Tables** and open the table by name.
2. On the **Application Access** tab, tick **Can delete** (field `delete_access`). Change nothing else on the table.
3. Click **Update**.

You may need to switch to the table's application scope, or confirm the cross-application edit, before the form lets you save. The change counts as a customisation of that application's table record.

| # | Table | Label | Owning application (scope) | Used by |
|---|-------|-------|-----------------------------|---------|
| 1 | `sn_gf_strategy` | Strategic Priority | Goal Framework (`sn_gf`) | Aviation, Hospitality, Health |
| 2 | `sn_gf_goal` | Goal | Goal Framework (`sn_gf`) | Aviation, Hospitality, Health |
| 3 | `sn_gf_goal_target` | Target | Goal Framework (`sn_gf`) | Aviation, Hospitality, Health |
| 4 | `cmn_value_stream` | Value Stream | Value stream artifacts (`sn_value_stream`) | All industries, if the value stream is created as a record |
| 5 | `cmdb_ci_sdlc_component` | SDLC Component | CMDB CI Class Models (`sn_cmdb_ci_class`) | Aviation (build path) |
| 6 | `cmdb_ci_aircraft` | Aircraft | CMDB CI Class Models (`sn_cmdb_ci_class`) | Aviation |
| 7 | `cmdb_ci_api` | API | CMDB CI Class Models (`sn_cmdb_ci_class`) | Aviation (buy path) |
| 8 | `cmdb_ci_iot` | IoT Device | CMDB CI Class Models (`sn_cmdb_ci_class`) | Hospitality / Health |
| 9 | `cmdb_ci_service_industry_equipment` | Service Industry Equipment | CMDB CI Class Models (`sn_cmdb_ci_class`) | Hospitality |
| 10 | `cmdb_ci_med_diagnostic_imaging` | Diagnostic Imaging | CMDB CI Class Models (`sn_cmdb_ci_class`) | Health |
| 11 | `cmdb_ci_appl_ai_application` | AI & Model Application | Data Foundation Model (`sn_cmdb_foundation`) | Hospitality / Health |
| 12 | `cmdb_ci_function_ai` | AI Function | Data Foundation Model (`sn_cmdb_foundation`) | Hospitality / Health |

No other table needs this. The rest of the game's tables either belong to global, where the global cleanup Script Include may delete, or already have Can delete on: `sn_align_core_*`, the service-instance classes, `cmdb_ci_query_based_service`, `spm_service_portfolio` and `cmdb_rel_ci`.

### Check

Run this as an admin in **Scripts - Background** (global). It only reads:

```js
['sn_gf_strategy','sn_gf_goal','sn_gf_goal_target','cmn_value_stream','cmdb_ci_sdlc_component',
 'cmdb_ci_aircraft','cmdb_ci_api','cmdb_ci_iot','cmdb_ci_service_industry_equipment',
 'cmdb_ci_med_diagnostic_imaging','cmdb_ci_appl_ai_application','cmdb_ci_function_ai'
].forEach(function (t) {
  var o = new GlideRecord('sys_db_object');
  o.get('name', t);
  gs.info(t + ' can delete = ' + o.getValue('delete_access'));
});
```

Every line should end in `= 1`.

### Undo

Untick **Can delete** on the same 12 tables. The game falls back to retiring records on those tables.

## Fallback when "Can delete" is off

For each record on a table where Can delete is off, reset:

1. still checks that the record belongs to the session (name starts with `<session number> · `, or `correlation_id` is the session),
2. sets only the status fields that exist on the record:

   | Record type | Fields set |
   |---|---|
   | CI (`cmdb_ci_*`) | `install_status` = 7 Retired, `operational_status` = 6 Retired |
   | Goal / Target (`sn_gf_goal`, `sn_gf_goal_target`) | `state` = cancelled, `active` = false |
   | Strategic Priority (`sn_gf_strategy`) | `active` = false |
   | Product model (`cmdb_model` family) | `status` = Retired |
   | Value Stream (`cmn_value_stream`) | none: it has no status field, so the record is reported under `left` |

3. reads the record back to confirm the change, then lists it under `retired` in the reset report, with the reason, e.g. `Can delete is off for cmdb_ci_aircraft (owned by sn_cmdb_ci_class); retired: install_status=Retired, operational_status=Retired`.

The record's Session Record row is kept. Once an admin switches Can delete on, the next reset of that session, or the daily cleanup for completed sessions, deletes it.

CMDB relationships (`cmdb_rel_ci`) are always deleted, retired records included, because that table already allows deletes.
