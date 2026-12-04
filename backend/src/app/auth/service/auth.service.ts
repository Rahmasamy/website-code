import {Knex} from "knex";
import {injectable, inject} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import type {Logger} from "../../../lib/logger/logger";
import type {IEmailProvider} from "../../../pkg/email/email.interface";
import {SystemRole} from "../../user/enums";
import {toUserProfile, UserProfile, UserService} from "../../user/service/user.service";
import {
    ForgetPasswordDTO,
    LoginDTO,
    RegisterDTO,
    ResendVerificationDTO,
    ResetPasswordDTO,
    VerifyEmailDTO,
} from "../dto/auth.dto";
import {emailVerificationEmail, passwordResetEmail} from "../templates/otp-emails";
import {EmailNotVerifiedError, IncorrectCredentialsError, InvalidOTPError} from "../errors";
import {OtpPurpose, RefreshTokenRevokedReason} from "../enums";
import {comparePassword, generateRefreshToken, hashPassword} from "../utils";
import {OtpService} from "./otp.service";
import {SessionService, SessionTokens} from "./session.service";

export interface SessionResult {
    user: UserProfile;
    tokens: SessionTokens;
}

/** Use cases of the Identity & Access module (spec docs-hub/specs/authentication.md). */
@injectable()
export class AuthService {
    constructor(
        @inject(TOKENS.UserService) private readonly userService: UserService,
        @inject(TOKENS.OtpService) private readonly otpService: OtpService,
        @inject(TOKENS.SessionService) private readonly sessionService: SessionService,
        @inject(TOKENS.EmailProvider) private readonly emailProvider: IEmailProvider,
        @inject(TOKENS.Db) private readonly db: Knex,
        @inject(TOKENS.Logger) private readonly logger: Logger,
    ) {}

    /** Creates an unverified customer and emails a verification code. No session is started. */
    register = async (data: RegisterDTO): Promise<UserProfile> => {
        const {user, otp} = await this.db.transaction(async (trx) => {
            const created = await this.userService.create({
                email: data.email,
                phone: data.phone,
                name: data.name,
                password: data.password,
                systemRole: SystemRole.CUSTOMER,
            }, trx);
            const code = await this.otpService.issue(created.id, OtpPurpose.EMAIL_VERIFICATION, trx);
            return {user: created, otp: code};
        });
        this.logger.info("User registered", {userId: user.id});
        await this.sendVerificationEmail(user.email, otp);
        return toUserProfile(user);
    }

    /** A correct code verifies the email and starts a session. */
    verifyEmail = async (data: VerifyEmailDTO): Promise<SessionResult> => {
        const user = await this.userService.findForAuthentication(data.email);
        if (!user || user.isEmailVerified()) {
            throw new InvalidOTPError();
        }
        const tokens = await this.db.transaction(async (trx) => {
            await this.otpService.consume(user.id, OtpPurpose.EMAIL_VERIFICATION, data.otp, trx);
            await this.userService.markEmailVerified(user.id, trx);
            return this.sessionService.start(user, trx);
        });
        this.logger.info("Email verified", {userId: user.id});
        const verified = await this.userService.findActiveById(user.id);
        return {user: toUserProfile(verified ?? user), tokens};
    }

    /** Always succeeds from the caller's point of view (no account enumeration). */
    resendVerification = async (data: ResendVerificationDTO): Promise<void> => {
        const user = await this.userService.findForAuthentication(data.email);
        if (!user || user.isEmailVerified()) {
            return;
        }
        const otp = await this.otpService.issue(user.id, OtpPurpose.EMAIL_VERIFICATION);
        await this.sendVerificationEmail(user.email, otp);
    }

    login = async (data: LoginDTO): Promise<SessionResult> => {
        const user = await this.userService.findForAuthentication(data.email);
        // Always run one bcrypt comparison so response time does not reveal whether the email exists.
        const passwordHash = user?.passwordHash ?? await this.dummyPasswordHash();
        const passwordMatches = await comparePassword(data.password, passwordHash);
        if (!user || !passwordMatches) {
            throw new IncorrectCredentialsError();
        }
        // Checked only after the password is proven, so it cannot be used to discover accounts.
        if (!user.isEmailVerified()) {
            throw new EmailNotVerifiedError();
        }
        const tokens = await this.sessionService.start(user);
        return {user: toUserProfile(user), tokens};
    }

    /** Always succeeds from the caller's point of view (no account enumeration). */
    forgetPassword = async (data: ForgetPasswordDTO): Promise<void> => {
        const user = await this.userService.findForAuthentication(data.email);
        if (!user) {
            return;
        }
        const otp = await this.otpService.issue(user.id, OtpPurpose.PASSWORD_RESET);
        const email = passwordResetEmail(otp, this.otpService.ttlMs(OtpPurpose.PASSWORD_RESET));
        await this.emailProvider.send(user.email, email.subject, email.html);
        this.logger.info("Password reset requested", {userId: user.id});
    }

    /** Consumes the code, changes the password and revokes every session, atomically. */
    resetPassword = async (data: ResetPasswordDTO): Promise<void> => {
        const user = await this.userService.findForAuthentication(data.email);
        if (!user) {
            throw new InvalidOTPError();
        }
        await this.db.transaction(async (trx) => {
            await this.otpService.consume(user.id, OtpPurpose.PASSWORD_RESET, data.otp, trx);
            await this.userService.changePassword(user.id, data.newPassword, trx);
            await this.sessionService.revokeAllForUser(user.id, RefreshTokenRevokedReason.PASSWORD_RESET, trx);
        });
        this.logger.info("Password reset completed", {userId: user.id});
    }

    refresh = async (rawRefreshToken: unknown): Promise<SessionTokens> => {
        return this.sessionService.rotate(rawRefreshToken);
    }

    logout = async (rawRefreshToken: unknown): Promise<void> => {
        await this.sessionService.revokeByToken(rawRefreshToken);
    }

    logoutAll = async (userId: number): Promise<void> => {
        await this.sessionService.revokeAllForUser(userId, RefreshTokenRevokedReason.LOGOUT_ALL);
    }

    private dummyHash: Promise<string> | undefined;

    /** A bcrypt hash of a random value, created once, used to equalize login timing for unknown emails. */
    private dummyPasswordHash(): Promise<string> {
        this.dummyHash ??= hashPassword(generateRefreshToken());
        return this.dummyHash;
    }

    private async sendVerificationEmail(to: string, otp: string): Promise<void> {
        const email = emailVerificationEmail(otp, this.otpService.ttlMs(OtpPurpose.EMAIL_VERIFICATION));
        try {
            await this.emailProvider.send(to, email.subject, email.html);
        } catch (error) {
            // The account stays unverified; the user can request a new code.
            this.logger.error("Failed to send verification email", {error});
        }
    }
}
