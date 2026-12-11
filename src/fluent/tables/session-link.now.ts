import '@servicenow/sdk/global'
import {
    DomainIdColumn,
    DomainPathColumn,
    Table,
    StringColumn,
    ReferenceColumn,
    ChoiceColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// One row per link the game drew between two session records.
export const x_1925408_csdmgame_sess_link = Table({
    name: 'x_1925408_csdmgame_sess_link',
    label: 'Session Link',
    display: 'link_type',
    schema: {
        // Domain separation: rows are stamped with the game's domain (property x_1925408_csdmgame.domain).
        sys_domain: DomainIdColumn({ label: 'Domain', default: 'global', maxLength: 32 }),
        sys_domain_path: DomainPathColumn({ label: 'Domain Path', maxLength: 255 }),
        session: ReferenceColumn({
            label: 'Session',
            referenceTable: 'x_1925408_csdmgame_session',
            mandatory: true,
            cascadeRule: 'delete',
        }),
        from_key: StringColumn({ label: 'From key', maxLength: 40, mandatory: true }),
        to_key: StringColumn({ label: 'To key', maxLength: 40, mandatory: true }),
        link_type: StringColumn({ label: 'Link type', maxLength: 120, mandatory: true }),
        link_kind: ChoiceColumn({
            label: 'Link kind',
            dropdown: 'dropdown_with_none',
            choices: {
                cmdb: { label: 'CMDB relationship', sequence: 10 },
                reference: { label: 'Reference field', sequence: 20 },
                map: { label: 'Map only', sequence: 30 },
                extension: { label: 'Extension', sequence: 40 },
            },
        }),
        cmdb_relationship: ReferenceColumn({
            label: 'CMDB relationship',
            referenceTable: 'cmdb_rel_ci',
            cascadeRule: 'clear',
        }),
        note: StringColumn({ label: 'Note', maxLength: 255 }),
        // Domain step that made the link (see the Session Record table).
        game_step: StringColumn({ label: 'Game step', maxLength: 10 }),
    },
    index: [
        {
            name: 'csdmqst_link_unique',
            unique: true,
            element: ['session', 'from_key', 'to_key', 'link_type'],
        },
    ],
})

Form({
    table: 'x_1925408_csdmgame_sess_link',
    view: default_view,
    sections: [
        {
            caption: 'Session Link',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'session', type: 'table_field' },
                        { field: 'from_key', type: 'table_field' },
                        { field: 'to_key', type: 'table_field' },
                        { field: 'link_type', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'link_kind', type: 'table_field' },
                        { field: 'cmdb_relationship', type: 'table_field' },
                        { field: 'note', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
