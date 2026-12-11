import '@servicenow/sdk/global'
import { ScriptInclude, ScheduledScript, CrossScopePrivilege } from '@servicenow/sdk/core'

// Server API used by the AI Experience (through the widget server script) and the daily job.
export const CsdmQuestApi = ScriptInclude({
    $id: Now.ID['CsdmQuestApi'],
    name: 'CsdmQuestApi',
    script: Now.include('../../script-includes/CsdmQuestApi.js'),
    description: 'CSDM Quest: game sessions, CMDB record/link creation, leaderboard and reset.',
    accessibleFrom: 'package_private',
    active: true,
})

// Aviation record map (phase 3): what each cleared domain step creates. Used by CsdmQuestApi.clearStep.
export const CsdmQuestAviation = ScriptInclude({
    $id: Now.ID['CsdmQuestAviation'],
    name: 'CsdmQuestAviation',
    script: Now.include('../../script-includes/CsdmQuestAviation.js'),
    description: 'CSDM Quest: aviation (Novarevo Airways) records and links per domain step.',
    accessibleFrom: 'package_private',
    active: true,
})

// Cleanup runs through global.CsdmQuestCleanup (installed once in global, option (a)).
CrossScopePrivilege({
    $id: Now.ID['xsp_exec_csdmquestcleanup'],
    operation: 'execute',
    status: 'allowed',
    targetName: 'CsdmQuestCleanup',
    targetScope: 'global',
    targetType: 'sys_script_include',
})

// Daily: reset in-progress sessions older than 24 h; clean records of completed sessions older than 7 days.
ScheduledScript({
    $id: Now.ID['csdmquest_daily_cleanup'],
    name: 'CSDM Quest daily cleanup',
    active: true,
    frequency: 'daily',
    executionTime: { hours: 3, minutes: 15, seconds: 0 },
    timeZone: 'UTC',
    script: `new x_1925408_csdmgame.CsdmQuestApi().dailyCleanup();`,
})

// Scriptable APIs the app calls (first granted by runtime tracking; declared so a fresh install has them).
CrossScopePrivilege({ $id: Now.ID['xsp_exec_gliderecord_insert'], operation: 'execute', status: 'allowed', targetName: 'GlideRecord.insert', targetScope: 'global', targetType: 'scriptable' })
CrossScopePrivilege({ $id: Now.ID['xsp_exec_gliderecord_update'], operation: 'execute', status: 'allowed', targetName: 'GlideRecord.update', targetScope: 'global', targetType: 'scriptable' })
CrossScopePrivilege({ $id: Now.ID['xsp_exec_gliderecord_deleterecord'], operation: 'execute', status: 'allowed', targetName: 'GlideRecord.deleteRecord', targetScope: 'global', targetType: 'scriptable' })
CrossScopePrivilege({ $id: Now.ID['xsp_exec_gliderecord_setvalue'], operation: 'execute', status: 'allowed', targetName: 'GlideRecord.setValue', targetScope: 'global', targetType: 'scriptable' })
CrossScopePrivilege({ $id: Now.ID['xsp_exec_glidetablehierarchy_gettables'], operation: 'execute', status: 'allowed', targetName: 'GlideTableHierarchy.getTables', targetScope: 'global', targetType: 'scriptable' })
CrossScopePrivilege({ $id: Now.ID['xsp_exec_glide_api_properties'], operation: 'execute', status: 'allowed', targetName: 'Glide API: properties', targetScope: 'global', targetType: 'scriptable' })
