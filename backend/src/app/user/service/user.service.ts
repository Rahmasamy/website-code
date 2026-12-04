import {Knex} from "knex";
import {inject, injectable} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {nowUtc} from "../../../pkg/utils/time";
import {SystemRole} from "../enums";
import {UserNotFoundError} from "../errors";
import {UserAlreadyExistsError} from "../../auth/errors";
import {hashPassword} from "../../auth/utils";
import {UserRepository} from "../repository/users.repo";
import {UpdateUserDTO} from "../dto/user.dto";
import {User} from "../entity/user.entity";

export interface CreateUserData {
    email: string;
    phone: string;
    name: string;
    password: string;
    systemRole: SystemRole;
}

export interface UserProfile {
    id: number;
    email: string;
    name: string;
    phone: string;
    systemRole: SystemRole;
    emailVerified: boolean;
    createdAt: Date;
}

/** Public API shape: never expose the password hash or internal columns. */
export function toUserProfile(user: User): UserProfile {
    return {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        systemRole: user.systemRole,
        emailVerified: user.isEmailVerified(),
        createdAt: user.createdAt,
    };
}

@injectable()
export class UserService {
    constructor(@inject(TOKENS.UserRepository) private readonly userRepository: UserRepository) {}

    create = async (data: CreateUserData, trx?: Knex.Transaction): Promise<User> => {
        if (await this.userRepository.existsByEmailOrPhone(data.email, data.phone)) {
            throw new UserAlreadyExistsError();
        }
        const now = nowUtc();
        return this.userRepository.create({
            email: data.email,
            phone: data.phone,
            name: data.name,
            passwordHash: await hashPassword(data.password),
            systemRole: data.systemRole,
            createdAt: now,
            updatedAt: now,
        }, trx);
    }

    /** For the auth module only: returns the full entity, including the password hash. */
    findForAuthentication = async (email: string): Promise<User | undefined> => {
        return this.userRepository.findByEmail(email);
    }

    /** For the auth module only: returns the full entity for token refresh. */
    findActiveById = async (userId: number): Promise<User | undefined> => {
        return this.userRepository.findById(userId);
    }

    markEmailVerified = async (userId: number, trx?: Knex.Transaction): Promise<void> => {
        await this.userRepository.markEmailVerified(userId, nowUtc(), trx);
    }

    changePassword = async (userId: number, newPassword: string, trx?: Knex.Transaction): Promise<void> => {
        await this.userRepository.updatePassword(userId, await hashPassword(newPassword), nowUtc(), trx);
    }

    getByUserId = async (userId: number): Promise<UserProfile> => {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new UserNotFoundError();
        }
        return toUserProfile(user);
    }

    updateProfile = async (userId: number, data: UpdateUserDTO): Promise<UserProfile> => {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new UserNotFoundError();
        }
        if (data.phone && data.phone !== user.phone
            && await this.userRepository.existsByPhoneExcludingUser(data.phone, userId)) {
            throw new UserAlreadyExistsError();
        }
        const updated = await this.userRepository.updateProfile(userId, data, nowUtc());
        return toUserProfile(updated);
    }
}
