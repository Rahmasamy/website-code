import "reflect-metadata";
import {container} from "tsyringe";
import type {Knex} from "knex";
import {cacheProvider} from "../cache/init";
import {emailProvider} from "../email/init";
import {db} from "../knex/knex";
import {Logger, logger} from "../logger/logger";
import {TOKENS} from "./tokens";
import type {ICacheProvider} from "../../pkg/cache/cache.interface";
import type {IEmailProvider} from "../../pkg/email/email.interface";

import {UserRepository} from "../../app/user/repository/users.repo";
import {AuthOtpRepository} from "../../app/auth/repository/auth-otp.repo";
import {RefreshTokenRepository} from "../../app/auth/repository/refresh-token.repo";
import {CustomerAddressRepository} from "../../app/customer-address/repository/customer-address.repo";

import {AuthService} from "../../app/auth/service/auth.service";
import {OtpService} from "../../app/auth/service/otp.service";
import {SessionService} from "../../app/auth/service/session.service";
import {UserService} from "../../app/user/service/user.service";
import {CustomerAddressService} from "../../app/customer-address/service/customer-address.service";

import {AuthController} from "../../app/auth/controller/auth.controller";
import {UserController} from "../../app/user/controller/user.controller";
import {CustomerAddressController} from "../../app/customer-address/controller/customer-address.controller";

// Infrastructure
container.registerInstance<Knex>(TOKENS.Db, db);
container.registerInstance<Logger>(TOKENS.Logger, logger);
container.registerInstance<ICacheProvider>(TOKENS.CacheProvider, cacheProvider);
container.registerInstance<IEmailProvider>(TOKENS.EmailProvider, emailProvider);

// Repositories
container.registerSingleton(TOKENS.UserRepository, UserRepository);
container.registerSingleton(TOKENS.AuthOtpRepository, AuthOtpRepository);
container.registerSingleton(TOKENS.RefreshTokenRepository, RefreshTokenRepository);
container.registerSingleton(TOKENS.CustomerAddressRepository, CustomerAddressRepository);

// Services
container.registerSingleton(TOKENS.OtpService, OtpService);
container.registerSingleton(TOKENS.SessionService, SessionService);
container.registerSingleton(TOKENS.AuthService, AuthService);
container.registerSingleton(TOKENS.UserService, UserService);
container.registerSingleton(TOKENS.CustomerAddressService, CustomerAddressService);

// Controllers
container.registerSingleton(TOKENS.AuthController, AuthController);
container.registerSingleton(TOKENS.UserController, UserController);
container.registerSingleton(TOKENS.CustomerAddressController, CustomerAddressController);

export {container};
