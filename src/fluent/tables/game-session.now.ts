import '@servicenow/sdk/global'
import {
    DomainIdColumn,
    DomainPathColumn,
    Table,
    StringColumn,
    ReferenceColumn,
    ChoiceColumn,
    IntegerColumn,
    DecimalColumn,
    DateTimeColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// One row per play-through. Kept after reset/cleanup so the leaderboard survives.
export const x_1925408_csdmgame_session = Table({
    name: 'x_1925408_csdmgame_session',
    label: 'Game Session',
    display: 'number',
    schema: {
        // Domain separation: rows are stamped with the game's domain (property x_1925408_csdmgame.domain).
        sys_domain: DomainIdColumn({ label: 'Domain', default: 'global', maxLength: 32 }),
        sys_domain_path: DomainPathColumn({ label: 'Domain Path', maxLength: 255 }),
        number: StringColumn({
            label: 'Number',
            maxLength: 40,
            readOnly: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        player: ReferenceColumn({ label: 'Player', referenceTable: 'sys_user', cascadeRule: 'clear' }),
        display_name: StringColumn({ label: 'Display name', maxLength: 40 }),
        industry: ChoiceColumn({
            label: 'Industry',
            dropdown: 'dropdown_with_none',
            choices: {
                aviation: { label: 'Aviation', sequence: 10 },
                hospitality: { label: 'Hospitality', sequence: 20 },
                health: { label: 'Health', sequence: 30 },
            },
        }),
        choices: StringColumn({ label: 'Choices (JSON)', maxLength: 4000 }),
        xp: IntegerColumn({ label: 'XP', default: '0' }),
        max_xp: IntegerColumn({ label: 'Max XP', default: '0' }),
        stars: IntegerColumn({ label: 'Stars', default: '0', min: 0, max: 3 }),
        capital: DecimalColumn({ label: 'Capital' }),
        run_cost: DecimalColumn({ label: 'Run cost / yr' }),
        revenue: DecimalColumn({ label: 'Revenue / yr' }),
        outage_cost: DecimalColumn({ label: 'Outage cost' }),
        status: ChoiceColumn({
            label: 'Status',
            default: 'in_progress',
            dropdown: 'dropdown_without_none',
            choices: {
                in_progress: { label: 'In progress', sequence: 10 },
                complete: { label: 'Complete', sequence: 20 },
                reset: { label: 'Reset', sequence: 30 },
            },
        }),
        started: DateTimeColumn({ label: 'Started' }),
        completed: DateTimeColumn({ label: 'Completed' }),
    },
    autoNumber: { prefix: 'CQ', number: 1000, numberOfDigits: 7 },
    index: [
        { name: 'csdmqst_session_board', unique: false, element: ['status', 'xp'] },
        { name: 'csdmqst_session_player', unique: false, element: ['player', 'status'] },
    ],
})

Form({
    table: 'x_1925408_csdmgame_session',
    view: default_view,
    sections: [
        {
            caption: 'Game Session',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'player', type: 'table_field' },
                        { field: 'display_name', type: 'table_field' },
                        { field: 'industry', type: 'table_field' },
                        { field: 'status', type: 'table_field' },
                        { field: 'started', type: 'table_field' },
                        { field: 'completed', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'xp', type: 'table_field' },
                        { field: 'max_xp', type: 'table_field' },
                        { field: 'stars', type: 'table_field' },
                        { field: 'capital', type: 'table_field' },
                        { field: 'run_cost', type: 'table_field' },
                        { field: 'revenue', type: 'table_field' },
                        { field: 'outage_cost', type: 'table_field' },
                    ],
                },
                { layout: 'one-column', elements: [{ field: 'choices', type: 'table_field' }] },
            ],
        },
    ],
})
