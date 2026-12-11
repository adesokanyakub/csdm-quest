import '@servicenow/sdk/global'
import { Record, CatalogItem } from '@servicenow/sdk/core'

// Shared demo catalog used by every session's Service Consumption step (not created per session).
export const novarevoBookingCatalog = Record({
    $id: Now.ID['novarevo_booking_catalog'],
    table: 'sc_catalog',
    data: {
        title: 'Novarevo Booking (demo)',
        description: 'CSDM Quest demo catalog for Novarevo Airways. Shared by all game sessions.',
        active: true,
    },
})

export const bookYegAbv = CatalogItem({
    $id: Now.ID['novarevo_book_yeg_abv'],
    name: 'Book YEG→ABV',
    shortDescription: 'Book a Novarevo Airways flight: Edmonton (YEG) to Abuja (ABV) (demo).',
    description: 'CSDM Quest demo item. Book a Novarevo Airways flight from Edmonton (YEG) to Abuja (ABV).',
    catalogs: [novarevoBookingCatalog],
    order: 100,
    active: true,
})

export const bookYyzLos = CatalogItem({
    $id: Now.ID['novarevo_book_yyz_los'],
    name: 'Book YYZ→LOS',
    shortDescription: 'Book a Novarevo Airways flight: Toronto (YYZ) to Lagos (LOS) (demo).',
    description: 'CSDM Quest demo item. Book a Novarevo Airways flight from Toronto (YYZ) to Lagos (LOS).',
    catalogs: [novarevoBookingCatalog],
    order: 200,
    active: true,
})

export const bookYqbAcc = CatalogItem({
    $id: Now.ID['novarevo_book_yqb_acc'],
    name: 'Book YQB→ACC',
    shortDescription: 'Book a Novarevo Airways flight: Quebec City (YQB) to Accra (ACC) (demo).',
    description: 'CSDM Quest demo item. Book a Novarevo Airways flight from Quebec City (YQB) to Accra (ACC).',
    catalogs: [novarevoBookingCatalog],
    order: 300,
    active: true,
})
