import {Router} from "express";
import {authenticate} from "../../lib/auth/guard";
import {TOKENS} from "../../lib/di/tokens";
import {container} from "../../lib/di/container";
import {idempotency} from "../../lib/idempotency/idempotency";
import {CustomerAddressController} from "./controller/customer-address.controller";

export const customerAddressRouter = Router();

const customerAddressController = container.resolve<CustomerAddressController>(TOKENS.CustomerAddressController);

customerAddressRouter.use(authenticate);
customerAddressRouter.get('/', customerAddressController.getAll);
customerAddressRouter.post('/', idempotency(), customerAddressController.create);
customerAddressRouter.patch('/:addressId', customerAddressController.update);
customerAddressRouter.delete('/:addressId', customerAddressController.remove);
