import {Router} from "express";
import {authRouter} from "./app/auth/routes";
import {healthRouter} from "./app/health/health.routes";
import {userRouter} from "./app/user/routes";
import {customerAddressRouter} from "./app/customer-address/routes";

export const routes = Router();

routes.use('/health', healthRouter);
routes.use('/auth', authRouter);
routes.use('/user', userRouter);
routes.use('/customer/addresses', customerAddressRouter);
