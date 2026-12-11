import '@servicenow/sdk/global'
import {
    DomainIdColumn,
    DomainPathColumn,
    Table,
    StringColumn,
    ReferenceColumn,
    ChoiceColumn,
    TableNameColumn,
    DocumentIdColumn,
    Form,
    default_view,
} from '@servicenow/sdk/core'

// One row per record a session created (or linked, for shared records) in the CMDB / platform tables.
// Cleanup deletes only what is listed here.
export const x_1925408_csdmgame_sess_record = Table({
    name: 'x_1925408_csdmgame_sess_record',
    label: 'Session Record',
    display: 'label',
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
        game_key: StringColumn({ label: 'Game key', maxLength: 40, mandatory: true }),
        target_table: TableNameColumn({ label: 'Target table' }),
        target_record: DocumentIdColumn({ label: 'Target record', dependent: 'target_table' }),
        domain: ChoiceColumn({
            label: 'Domain',
            dropdown: 'dropdown_with_none',
            choices: {
                foundation: { label: 'Foundation', sequence: 10 },
                ideation: { label: 'Ideation & Strategy', sequence: 20 },
                design: { label: 'Design & Planning', sequence: 30 },
                build: { label: 'Build & Integration', sequence: 40 },
                delivery: { label: 'Service Delivery', sequence: 50 },
                consumption: { label: 'Service Consumption', sequence: 60 },
                portfolio: { label: 'Manage Portfolio', sequence: 70 },
            },
        }),
        label: StringColumn({ label: 'Label', maxLength: 255 }),
        kind: StringColumn({ label: 'Kind', maxLength: 40 }),
        // Domain step that made the record (found, idea, design, build, deliv, cons, port): clearing a step again
        // retires what that step and the later ones made.
        game_step: StringColumn({ label: 'Game step', maxLength: 10 }),
    },
    index: [{ name: 'csdmqst_rec_session_key', unique: true, element: ['session', 'game_key'] }],
})

Form({
    table: 'x_1925408_csdmgame_sess_record',
    view: default_view,
    sections: [
        {
            caption: 'Session Record',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'session', type: 'table_field' },
                        { field: 'game_key', type: 'table_field' },
                        { field: 'domain', type: 'table_field' },
                        { field: 'kind', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'label', type: 'table_field' },
                        { field: 'target_table', type: 'table_field' },
                        { field: 'target_record', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
