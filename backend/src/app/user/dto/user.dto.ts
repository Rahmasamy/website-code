import {IsNumberString, IsOptional, IsString, Length, MaxLength, MinLength} from "class-validator";
import {USER_LIMITS} from "../constants";

export class UpdateUserDTO {
    @IsOptional()
    @IsString()
    @MinLength(1)
    @MaxLength(USER_LIMITS.NAME_MAX)
    name?: string;

    @IsOptional()
    @IsNumberString({no_symbols: true})
    @Length(USER_LIMITS.PHONE_MIN, USER_LIMITS.PHONE_MAX)
    phone?: string;
}
