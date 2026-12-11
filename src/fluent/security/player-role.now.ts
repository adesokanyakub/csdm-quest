import '@servicenow/sdk/global'
import { Acl, Role } from '@servicenow/sdk/core'

// Who may play: opens the AI Experience (aiux.json experienceAcls), runs the game widget and its server calls
// (@acl on the widget), sees the CSDM Quest menu, and reads the Game Session list. Admins pass every check.
export const playerRole = Role({
    name: 'x_1925408_csdmgame.player',
    description: 'CSDM Quest: play the game and see the game sessions (leaderboard rows).',
})

// Read the Game Session table (one row per play-through: player, display name, score, status).
// The game writes sessions and CMDB records from server code, so no create/write rules are needed.
Acl({
    $id: Now.ID['acl_session_read_player'],
    type: 'record',
    table: 'x_1925408_csdmgame_session',
    operation: 'read',
    roles: [playerRole],
    description: 'CSDM Quest players can read game sessions.',
})
