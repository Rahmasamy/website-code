/** Column length limits for `customer_addresses`; keep in sync with the migration. */
export const ADDRESS_LIMITS = {
    LABEL_MAX: 50,
    COUNTRY_MAX: 60,
    CITY_MAX: 60,
    STREET_MAX: 150,
    BUILDING_MAX: 50,
    APARTMENT_MAX: 20,
} as const;

export const CUSTOMER_ADDRESSES_TABLE = "customer_addresses";
