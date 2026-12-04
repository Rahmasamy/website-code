import {Knex} from "knex";
import {inject, injectable} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {nowUtc} from "../../../pkg/utils/time";
import {AddressNotFoundError} from "../errors";
import {CustomerAddressRepository} from "../repository/customer-address.repo";
import {CustomerAddress} from "../entity/customer-address.entity";
import {CreateAddressDTO, UpdateAddressDTO} from "../dto/customer-address.dto";
import {AddressType} from "../enums";

export interface AddressResponse {
    id: number;
    label: string;
    country: string;
    city: string;
    street: string;
    building: string | null;
    apartmentNumber: string | null;
    type: AddressType;
    lat: number;
    lng: number;
    isDefault: boolean;
}

function toResponse(address: CustomerAddress): AddressResponse {
    return {
        id: address.id,
        label: address.label,
        country: address.country,
        city: address.city,
        street: address.street,
        building: address.building,
        apartmentNumber: address.apartmentNumber,
        type: address.type,
        lat: address.lat,
        lng: address.lng,
        isDefault: address.isDefault,
    };
}

@injectable()
export class CustomerAddressService {
    constructor(
        @inject(TOKENS.CustomerAddressRepository) private readonly addressRepository: CustomerAddressRepository,
        @inject(TOKENS.Db) private readonly db: Knex,
    ) {}

    getByUserId = async (userId: number): Promise<AddressResponse[]> => {
        const addresses = await this.addressRepository.findByUserId(userId);
        return addresses.map(toResponse);
    }

    /** Setting a new default and clearing the old one happen atomically (one default per customer). */
    create = async (userId: number, data: CreateAddressDTO): Promise<AddressResponse> => {
        const address = await this.db.transaction(async (trx) => {
            const now = nowUtc();
            if (data.isDefault) {
                await this.addressRepository.clearDefault(userId, now, trx);
            }
            return this.addressRepository.create(userId, data, now, trx);
        });
        return toResponse(address);
    }

    update = async (userId: number, addressId: number, data: UpdateAddressDTO): Promise<AddressResponse> => {
        const address = await this.db.transaction(async (trx) => {
            if (!(await this.addressRepository.existsForUser(addressId, userId, trx))) {
                throw new AddressNotFoundError();
            }
            const now = nowUtc();
            if (data.isDefault) {
                await this.addressRepository.clearDefault(userId, now, trx);
            }
            return this.addressRepository.updateForUser(addressId, userId, data, now, trx);
        });
        return toResponse(address);
    }

    remove = async (userId: number, addressId: number): Promise<void> => {
        if (!(await this.addressRepository.deleteForUser(addressId, userId))) {
            throw new AddressNotFoundError();
        }
    }
}
