import {IsBoolean, IsEnum, IsLatitude, IsLongitude, IsOptional, IsString, MaxLength, MinLength} from "class-validator";
import {AddressType} from "../enums";
import {ADDRESS_LIMITS} from "../constants";

export class CreateAddressDTO {
    @IsString()
    @MinLength(1)
    @MaxLength(ADDRESS_LIMITS.LABEL_MAX)
    label!: string;

    @IsString()
    @MinLength(1)
    @MaxLength(ADDRESS_LIMITS.COUNTRY_MAX)
    country!: string;

    @IsString()
    @MinLength(1)
    @MaxLength(ADDRESS_LIMITS.CITY_MAX)
    city!: string;

    @IsString()
    @MinLength(1)
    @MaxLength(ADDRESS_LIMITS.STREET_MAX)
    street!: string;

    @IsOptional()
    @IsString()
    @MaxLength(ADDRESS_LIMITS.BUILDING_MAX)
    building?: string;

    @IsOptional()
    @IsString()
    @MaxLength(ADDRESS_LIMITS.APARTMENT_MAX)
    apartmentNumber?: string;

    @IsEnum(AddressType)
    type!: AddressType;

    @IsLatitude()
    lat!: number;

    @IsLongitude()
    lng!: number;

    @IsBoolean()
    isDefault!: boolean;
}

export class UpdateAddressDTO {
    @IsOptional()
    @IsString()
    @MinLength(1)
    @MaxLength(ADDRESS_LIMITS.LABEL_MAX)
    label?: string;

    @IsOptional()
    @IsString()
    @MinLength(1)
    @MaxLength(ADDRESS_LIMITS.COUNTRY_MAX)
    country?: string;

    @IsOptional()
    @IsString()
    @MinLength(1)
    @MaxLength(ADDRESS_LIMITS.CITY_MAX)
    city?: string;

    @IsOptional()
    @IsString()
    @MinLength(1)
    @MaxLength(ADDRESS_LIMITS.STREET_MAX)
    street?: string;

    @IsOptional()
    @IsString()
    @MaxLength(ADDRESS_LIMITS.BUILDING_MAX)
    building?: string;

    @IsOptional()
    @IsString()
    @MaxLength(ADDRESS_LIMITS.APARTMENT_MAX)
    apartmentNumber?: string;

    @IsOptional()
    @IsEnum(AddressType)
    type?: AddressType;

    @IsOptional()
    @IsLatitude()
    lat?: number;

    @IsOptional()
    @IsLongitude()
    lng?: number;

    @IsOptional()
    @IsBoolean()
    isDefault?: boolean;
}
