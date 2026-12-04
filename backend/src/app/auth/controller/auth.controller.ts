import {NextFunction, Request, Response} from "express";
import {inject, injectable} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {requireUserId} from "../../../lib/auth/guard";
import {sendSuccess} from "../../../lib/http/response";
import {HttpStatus} from "../../../lib/http/status";
import {validateBody} from "../../../lib/validation/validate";
import {AUTH_COOKIES, clearSessionCookies, setSessionCookies} from "../../../lib/utils/cookie";
import {
    ForgetPasswordDTO,
    LoginDTO,
    RegisterDTO,
    ResendVerificationDTO,
    ResetPasswordDTO,
    VerifyEmailDTO,
} from "../dto/auth.dto";
import {AuthService} from "../service/auth.service";

const FORGET_PASSWORD_MESSAGE = "If an account exists for this email, a reset code has been sent";
const RESEND_VERIFICATION_MESSAGE = "If this email needs verification, a new code has been sent";
const RESET_PASSWORD_MESSAGE = "Password reset successfully, please log in again";

/** Tokens travel only in httpOnly cookies; they are never returned in the response body. */
@injectable()
export class AuthController {
    constructor(@inject(TOKENS.AuthService) private readonly authService: AuthService) {}

    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await validateBody(RegisterDTO, req.body);
            const user = await this.authService.register(data);
            sendSuccess(res, {user, verificationRequired: true}, HttpStatus.CREATED);
        } catch (err) {
            next(err);
        }
    }

    verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await validateBody(VerifyEmailDTO, req.body);
            const {user, tokens} = await this.authService.verifyEmail(data);
            setSessionCookies(res, tokens.accessToken, tokens.refreshToken, tokens.refreshExpiresAt);
            sendSuccess(res, {user});
        } catch (err) {
            next(err);
        }
    }

    resendVerification = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await validateBody(ResendVerificationDTO, req.body);
            await this.authService.resendVerification(data);
            sendSuccess(res, {message: RESEND_VERIFICATION_MESSAGE});
        } catch (err) {
            next(err);
        }
    }

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await validateBody(LoginDTO, req.body);
            const {user, tokens} = await this.authService.login(data);
            setSessionCookies(res, tokens.accessToken, tokens.refreshToken, tokens.refreshExpiresAt);
            sendSuccess(res, {user});
        } catch (err) {
            next(err);
        }
    }

    forgetPassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await validateBody(ForgetPasswordDTO, req.body);
            await this.authService.forgetPassword(data);
            sendSuccess(res, {message: FORGET_PASSWORD_MESSAGE});
        } catch (err) {
            next(err);
        }
    }

    resetPassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await validateBody(ResetPasswordDTO, req.body);
            await this.authService.resetPassword(data);
            clearSessionCookies(res);
            sendSuccess(res, {message: RESET_PASSWORD_MESSAGE});
        } catch (err) {
            next(err);
        }
    }

    refresh = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const tokens = await this.authService.refresh(req.cookies?.[AUTH_COOKIES.REFRESH_TOKEN]);
            setSessionCookies(res, tokens.accessToken, tokens.refreshToken, tokens.refreshExpiresAt);
            sendSuccess(res, {refreshed: true});
        } catch (err) {
            // A rejected refresh ends the client's session state as well.
            clearSessionCookies(res);
            next(err);
        }
    }

    logout = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.authService.logout(req.cookies?.[AUTH_COOKIES.REFRESH_TOKEN]);
            clearSessionCookies(res);
            res.status(HttpStatus.NO_CONTENT).end();
        } catch (err) {
            next(err);
        }
    }

    logoutAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.authService.logoutAll(requireUserId(req));
            clearSessionCookies(res);
            res.status(HttpStatus.NO_CONTENT).end();
        } catch (err) {
            next(err);
        }
    }
}
