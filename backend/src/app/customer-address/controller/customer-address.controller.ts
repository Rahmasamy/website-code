import {NextFunction, Request, Response} from "express";
import {injectable, inject} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {requireUserId} from "../../../lib/auth/guard";
import {ValidationError} from "../../../lib/error/AppError";
import {sendSuccess} from "../../../lib/http/response";
import {HttpStatus} from "../../../lib/http/status";
import {validateBody} from "../../../lib/validation/validate";
import {CustomerAddressService} from "../service/customer-address.service";
import {CreateAddressDTO, UpdateAddressDTO} from "../dto/customer-address.dto";

function parseAddressId(req: Request): number {
    const id = Number(req.params.addressId);
    if (!Number.isSafeInteger(id) || id < 1) {
        throw new ValidationError("addressId must be a positive integer");
    }
    return id;
}

@injectable()
export class CustomerAddressController {
    constructor(@inject(TOKENS.CustomerAddressService) private readonly customerAddressService: CustomerAddressService) {}

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const addresses = await this.customerAddressService.getByUserId(requireUserId(req));
            sendSuccess(res, addresses);
        } catch (err) {
            next(err);
        }
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await validateBody(CreateAddressDTO, req.body);
            const address = await this.customerAddressService.create(requireUserId(req), data);
            sendSuccess(res, address, HttpStatus.CREATED);
        } catch (err) {
            next(err);
        }
    }

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const addressId = parseAddressId(req);
            const data = await validateBody(UpdateAddressDTO, req.body);
            const address = await this.customerAddressService.update(requireUserId(req), addressId, data);
            sendSuccess(res, address);
        } catch (err) {
            next(err);
        }
    }

    remove = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.customerAddressService.remove(requireUserId(req), parseAddressId(req));
            res.status(HttpStatus.NO_CONTENT).end();
        } catch (err) {
            next(err);
        }
    }
}
