import '@servicenow/sdk/global'
import { Property, Record } from '@servicenow/sdk/core'

// Domain separation: the domain every game record is created in. Empty (the default) = the player's own domain,
// which is all an instance without domain separation needs. Every `now-sdk install` writes this value back, so
// `pnpm run deploy` (scripts/deploy.mjs) sets it again from CSDMQUEST_DOMAIN in the local .env after installing.
// App configuration itself stays in global.
export const gameDomain = Property({
    $id: Now.ID['prop_game_domain'],
    name: 'x_1925408_csdmgame.domain',
    type: 'string',
    value: '',
    description:
        "CSDM Quest: sys_id of the domain (domain separation) that game data is created in: CSDM records, session rows and the shared group. Leave empty to use the player's own domain.",
    roles: { read: ['admin'], write: ['admin'] },
})

// CMDB relationship type used by the Foundation step (business process operationalizes a capability).
// Created once with the app (approved by the instance owner); the game never creates relationship types at runtime.
export const operationalizesRelType = Record({
    $id: Now.ID['rel_type_operationalizes'],
    table: 'cmdb_rel_type',
    data: {
        name: 'Operationalizes::Operationalized by',
        parent_descriptor: 'Operationalizes',
        child_descriptor: 'Operationalized by',
        end_point: false,
    },
})

// The shared group "Flight Operations" is created once, in the game domain, by scripts/global/setup-global.js
// (the typed Record API does not accept sys_domain on sys_user_group).
