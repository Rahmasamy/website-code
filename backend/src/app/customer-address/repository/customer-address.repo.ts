import {Knex} from "knex";
import {inject, injectable} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {CustomerAddress} from "../entity/customer-address.entity";
import {AddressType} from "../enums";
import {CUSTOMER_ADDRESSES_TABLE} from "../constants";

const ADDRESS_COLUMNS: string[] = [
    "id", "user_id", "label", "country", "city", "street",
    "building", "apartment_number", "type", "lat", "lng", "is_default", "created_at", "updated_at",
];

interface AddressRow {
    id: number;
    user_id: number;
    label: string;
    country: string;
    city: string;
    street: string;
    building: string | null;
    apartment_number: string | null;
    type: AddressType;
    lat: string;
    lng: string;
    is_default: boolean;
    created_at: Date;
    updated_at: Date;
}

export interface AddressFields {
    label: string;
    country: string;
    city: string;
    street: string;
    building?: string | null;
    apartmentNumber?: string | null;
    type: AddressType;
    lat: number;
    lng: number;
    isDefault: boolean;
}

function toEntity(row: AddressRow): CustomerAddress {
    return new CustomerAddress({
        id: row.id,
        userId: row.user_id,
        label: row.label,
        country: row.country,
        city: row.city,
        street: row.street,
        building: row.building,
        apartmentNumber: row.apartment_number,
        type: row.type,
        // DECIMAL columns come back as strings from pg.
        lat: Number.parseFloat(row.lat),
        lng: Number.parseFloat(row.lng),
        isDefault: row.is_default,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
    });
}

@injectable()
export class CustomerAddressRepository {
    constructor(@inject(TOKENS.Db) private readonly db: Knex) {}

    async findByUserId(userId: number): Promise<CustomerAddress[]> {
        const rows: AddressRow[] = await this.db(CUSTOMER_ADDRESSES_TABLE)
            .select(ADDRESS_COLUMNS)
            .where("user_id", userId)
            .orderBy([{column: "is_default", order: "desc"}, {column: "id", order: "asc"}]);
        return rows.map(toEntity);
    }

    /** Scoped by owner so one customer can never read or change another customer's address. */
    async existsForUser(addressId: number, userId: number, trx?: Knex.Transaction): Promise<boolean> {
        const result = await (trx ?? this.db).raw<{rows: {exists: boolean}[]}>(
            `SELECT EXISTS (SELECT 1 FROM ${CUSTOMER_ADDRESSES_TABLE} WHERE id = ? AND user_id = ?) AS "exists"`,
            [addressId, userId],
        );
        return result.rows[0].exists;
    }

    async create(userId: number, fields: AddressFields, now: Date, trx: Knex.Transaction): Promise<CustomerAddress> {
        const [row] = await trx<AddressRow>(CUSTOMER_ADDRESSES_TABLE)
            .insert({
                user_id: userId,
                label: fields.label,
                country: fields.country,
                city: fields.city,
                street: fields.street,
                building: fields.building ?? null,
                apartment_number: fields.apartmentNumber ?? null,
                type: fields.type,
                lat: String(fields.lat),
                lng: String(fields.lng),
                is_default: fields.isDefault,
                created_at: now,
                updated_at: now,
            })
            .returning(ADDRESS_COLUMNS);
        return toEntity(row as AddressRow);
    }

    async updateForUser(addressId: number, userId: number, fields: Partial<AddressFields>, now: Date, trx: Knex.Transaction): Promise<CustomerAddress> {
        // Knex skips undefined values, so only provided fields are updated.
        const [row] = await trx<AddressRow>(CUSTOMER_ADDRESSES_TABLE)
            .where({id: addressId, user_id: userId})
            .update({
                label: fields.label,
                country: fields.country,
                city: fields.city,
                street: fields.street,
                building: fields.building,
                apartment_number: fields.apartmentNumber,
                type: fields.type,
                lat: fields.lat === undefined ? undefined : String(fields.lat),
                lng: fields.lng === undefined ? undefined : String(fields.lng),
                is_default: fields.isDefault,
                updated_at: now,
            })
            .returning(ADDRESS_COLUMNS);
        return toEntity(row as AddressRow);
    }

    /** Returns false when nothing was deleted (missing or owned by someone else). */
    async deleteForUser(addressId: number, userId: number): Promise<boolean> {
        const deleted = await this.db(CUSTOMER_ADDRESSES_TABLE).where({id: addressId, user_id: userId}).delete();
        return deleted > 0;
    }

    async clearDefault(userId: number, now: Date, trx: Knex.Transaction): Promise<void> {
        await trx(CUSTOMER_ADDRESSES_TABLE)
            .where({user_id: userId, is_default: true})
            .update({is_default: false, updated_at: now});
    }
}
