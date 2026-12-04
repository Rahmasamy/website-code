import {comparePassword, generateOTP, hashOTP, hashPassword, OTP_LENGTH, otpHashesMatch} from "../../app/auth/utils";

describe("password hashing", () => {
    it("verifies the right password and rejects a wrong one", async () => {
        const hashed = await hashPassword("password");

        expect(await comparePassword("password", hashed)).toBe(true);
        expect(await comparePassword("wrong", hashed)).toBe(false);
    });
});

describe("OTP helpers", () => {
    it("generates numeric codes of the configured length", () => {
        for (let i = 0; i < 50; i++) {
            expect(generateOTP()).toMatch(new RegExp(`^\\d{${OTP_LENGTH}}$`));
        }
    });

    it("matches hashes of the same code only", () => {
        expect(otpHashesMatch(hashOTP("123456"), hashOTP("123456"))).toBe(true);
        expect(otpHashesMatch(hashOTP("123456"), hashOTP("654321"))).toBe(false);
    });
});
