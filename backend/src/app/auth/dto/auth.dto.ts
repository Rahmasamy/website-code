import {
    IsEmail,
    IsNotEmpty,
    IsNumberString,
    IsString,
    IsStrongPassword,
    Length,
    MaxLength,
    MinLength,
} from "class-validator";
import {USER_LIMITS} from "../../user/constants";
import {OTP_LENGTH} from "../utils";

const PASSWORD_MIN_LENGTH = 8;
/** bcrypt only uses the first 72 bytes of a password. */
const PASSWORD_MAX_LENGTH = 72;

const STRONG_PASSWORD_RULES = {
    minLength: PASSWORD_MIN_LENGTH,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
};
const STRONG_PASSWORD_MESSAGE =
    `Password must be ${PASSWORD_MIN_LENGTH}-${PASSWORD_MAX_LENGTH} characters and include an uppercase letter, a lowercase letter, a number and a symbol.`;

/** Public self-registration always creates a customer; roles are never client-controlled. */
export class RegisterDTO {
    @IsEmail()
    @MaxLength(USER_LIMITS.EMAIL_MAX)
    email!: string;

    @IsNumberString({no_symbols: true})
    @Length(USER_LIMITS.PHONE_MIN, USER_LIMITS.PHONE_MAX)
    phone!: string;

    @IsString()
    @MinLength(1)
    @MaxLength(USER_LIMITS.NAME_MAX)
    name!: string;

    @IsStrongPassword(STRONG_PASSWORD_RULES, {message: STRONG_PASSWORD_MESSAGE})
    @MaxLength(PASSWORD_MAX_LENGTH, {message: STRONG_PASSWORD_MESSAGE})
    password!: string;
}

export class LoginDTO {
    @IsEmail()
    @MaxLength(USER_LIMITS.EMAIL_MAX)
    email!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(PASSWORD_MAX_LENGTH)
    password!: string;
}

export class ForgetPasswordDTO {
    @IsEmail()
    @MaxLength(USER_LIMITS.EMAIL_MAX)
    email!: string;
}

export class ResetPasswordDTO {
    @IsEmail()
    @MaxLength(USER_LIMITS.EMAIL_MAX)
    email!: string;

    @IsNumberString({no_symbols: true})
    @Length(OTP_LENGTH, OTP_LENGTH)
    otp!: string;

    @IsStrongPassword(STRONG_PASSWORD_RULES, {message: STRONG_PASSWORD_MESSAGE})
    @MaxLength(PASSWORD_MAX_LENGTH, {message: STRONG_PASSWORD_MESSAGE})
    newPassword!: string;
}

export class VerifyEmailDTO {
    @IsEmail()
    @MaxLength(USER_LIMITS.EMAIL_MAX)
    email!: string;

    @IsNumberString({no_symbols: true})
    @Length(OTP_LENGTH, OTP_LENGTH)
    otp!: string;
}

export class ResendVerificationDTO {
    @IsEmail()
    @MaxLength(USER_LIMITS.EMAIL_MAX)
    email!: string;
}
