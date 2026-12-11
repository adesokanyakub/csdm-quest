import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { playerRole } from '../security/player-role.now'

// Navigator menu "CSDM Quest" for players (role x_1925408_csdmgame.player; admins see it too).
export const csdmQuestMenu = ApplicationMenu({
    $id: Now.ID['menu_csdmquest'],
    title: 'CSDM Quest',
    hint: 'Play CSDM Quest and see game sessions',
    description: 'CSDM Quest: an arcade game that builds a real CSDM 5 model in the CMDB.',
    roles: [playerRole],
    active: true,
})

// Opens the AI Experience in its own browser tab (the game is a full page, not a classic form).
export const playModule = Record({
    $id: Now.ID['module_csdmquest_play'],
    table: 'sys_app_module',
    data: {
        title: 'Play CSDM Quest',
        application: csdmQuestMenu,
        link_type: 'DIRECT',
        query: 'aiux/csdm-quest/home',
        window_name: '_blank',
        hint: 'Open the game in a new tab',
        roles: ['x_1925408_csdmgame.player'],
        active: true,
        order: 100,
    },
})

// The Game Session table (one row per play-through, kept for the leaderboard); players have read access.
export const sessionsModule = Record({
    $id: Now.ID['module_csdmquest_sessions'],
    table: 'sys_app_module',
    data: {
        title: 'Game Sessions',
        application: csdmQuestMenu,
        link_type: 'LIST',
        name: 'x_1925408_csdmgame_session',
        hint: 'One row per play-through: player, score and status',
        roles: ['x_1925408_csdmgame.player'],
        active: true,
        order: 200,
    },
})
