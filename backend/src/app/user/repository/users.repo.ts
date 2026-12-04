import {Knex} from "knex";
import {inject, injectable} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {User} from "../entity/user.entity";
import {SystemRole} from "../enums";
import {USERS_TABLE} from "../constants";

const USER_COLUMNS: string[] = [
    "id", "email", "phone", "name", "password_hash", "system_role", "email_verified_at", "created_at", "updated_at", "deleted_at",
];

interface UserRow {
    id: number;
    email: string;
    phone: string;
    name: string;
    password_hash: string;
    system_role: SystemRole;
    created_at: Date;
    updated_at: Date;
    email_verified_at: Date | null;
    deleted_at: Date | null;
}

export interface CreateUserRecord {
    email: string;
    phone: string;
    name: string;
    passwordHash: string;
    systemRole: SystemRole;
    createdAt: Date;
    updatedAt: Date;
}

function toEntity(row: UserRow): User {
    return new User({
        id: row.id,
        email: row.email,
        phone: row.phone,
        name: row.name,
        passwordHash: row.password_hash,
        systemRole: row.system_role,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        deletedAt: row.deleted_at,
        emailVerifiedAt: row.email_verified_at,
    });
}

@injectable()
export class UserRepository {
    constructor(@inject(TOKENS.Db) private readonly db: Knex) {}

    async findByEmail(email: string): Promise<User | undefined> {
        const row: UserRow | undefined = await this.db(USERS_TABLE)
            .select(USER_COLUMNS)
            .where("email", email)
            .whereNull("deleted_at")
            .first();
        return row ? toEntity(row) : undefined;
    }

    async findById(id: number): Promise<User | undefined> {
        const row: UserRow | undefined = await this.db(USERS_TABLE)
            .select(USER_COLUMNS)
            .where("id", id)
            .whereNull("deleted_at")
            .first();
        return row ? toEntity(row) : undefined;
    }

    async existsByEmailOrPhone(email: string, phone: string): Promise<boolean> {
        const result = await this.db.raw<{rows: {exists: boolean}[]}>(
            `SELECT EXISTS (SELECT 1 FROM ${USERS_TABLE} WHERE email = ? OR phone = ?) AS "exists"`,
            [email, phone],
        );
        return result.rows[0].exists;
    }

    async existsByPhoneExcludingUser(phone: string, userId: number): Promise<boolean> {
        const result = await this.db.raw<{rows: {exists: boolean}[]}>(
            `SELECT EXISTS (SELECT 1 FROM ${USERS_TABLE} WHERE phone = ? AND id <> ?) AS "exists"`,
            [phone, userId],
        );
        return result.rows[0].exists;
    }

    async create(user: CreateUserRecord, trx?: Knex.Transaction): Promise<User> {
        const [row] = await (trx ?? this.db)<UserRow>(USERS_TABLE)
            .insert({
                email: user.email,
                phone: user.phone,
                name: user.name,
                password_hash: user.passwordHash,
                system_role: user.systemRole,
                email_verified_at: null,
                created_at: user.createdAt,
                updated_at: user.updatedAt,
            })
            .returning(USER_COLUMNS);
        return toEntity(row as UserRow);
    }

    async markEmailVerified(id: number, verifiedAt: Date, trx?: Knex.Transaction): Promise<void> {
        await (trx ?? this.db)(USERS_TABLE)
            .where("id", id)
            .whereNull("email_verified_at")
            .update({email_verified_at: verifiedAt, updated_at: verifiedAt});
    }

    async updatePassword(id: number, passwordHash: string, updatedAt: Date, trx?: Knex.Transaction): Promise<void> {
        await (trx ?? this.db)(USERS_TABLE)
            .where("id", id)
            .update({password_hash: passwordHash, updated_at: updatedAt});
    }

    async updateProfile(id: number, data: {name?: string; phone?: string}, updatedAt: Date): Promise<User> {
        const [row] = await this.db<UserRow>(USERS_TABLE)
            .where("id", id)
            .update({name: data.name, phone: data.phone, updated_at: updatedAt})
            .returning(USER_COLUMNS);
        return toEntity(row as UserRow);
    }
}
