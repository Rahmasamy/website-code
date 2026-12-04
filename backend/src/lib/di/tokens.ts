export const TOKENS = {
    // Infrastructure
    Db: Symbol.for("Db"),
    Logger: Symbol.for("Logger"),
    CacheProvider: Symbol.for("CacheProvider"),
    EmailProvider: Symbol.for("EmailProvider"),

    // Repositories
    UserRepository: Symbol.for("UserRepository"),
    AuthOtpRepository: Symbol.for("AuthOtpRepository"),
    RefreshTokenRepository: Symbol.for("RefreshTokenRepository"),
    CustomerAddressRepository: Symbol.for("CustomerAddressRepository"),

    // Services
    AuthService: Symbol.for("AuthService"),
    OtpService: Symbol.for("OtpService"),
    SessionService: Symbol.for("SessionService"),
    UserService: Symbol.for("UserService"),
    CustomerAddressService: Symbol.for("CustomerAddressService"),

    // Controllers
    AuthController: Symbol.for("AuthController"),
    UserController: Symbol.for("UserController"),
    CustomerAddressController: Symbol.for("CustomerAddressController"),
} as const;
