import request from "supertest";
import {createApp} from "../../../app";
import {hashPassword} from "../../../app/auth/utils";
import {SystemRole} from "../../../app/user/enums";
import {cacheProvider} from "../../../lib/cache/init";
import {db} from "../../../lib/knex/knex";
import {HTTP_HEADERS} from "../../../lib/http/headers";
import {HttpStatus} from "../../../lib/http/status";
import {ErrorCode} from "../../../lib/error/error-codes";
import {truncateAll} from "../../helpers/util";

jest.mock("../../../lib/email/init", () => {
    const sent: Array<{to: string; subject: string; html: string}> = [];
    return {
        emailProvider: {
            sent,
            send: async (to: string, subject: string, html: string) => {
                sent.push({to, subject, html});
            },
            reset: () => {
                sent.length = 0;
            },
        },
    };
});

import {emailProvider} from "../../../lib/email/init";

const mailbox = emailProvider as unknown as {sent: Array<{to: string; subject: string; html: string}>; reset: () => void};
const app = createApp();

const PASSWORD = "Str0ng!Passw0rd";
const NEW_PASSWORD = "N3w!Passw0rd";
const OTP_PATTERN = /\b(\d{6})\b/;

// Unique identities per test keep rate-limit counters in the shared Redis from interfering.
let sequence = 0;
function identity() {
    sequence += 1;
    const unique = `${Date.now()}${sequence}`;
    return {
        name: "Test Customer",
        email: `customer-${unique}@example.test`,
        phone: `010${unique.slice(-8)}`,
        password: PASSWORD,
    };
}

async function insertUser(user: ReturnType<typeof identity>, verified = true) {
    const now = new Date();
    await db("users").insert({
        name: user.name,
        email: user.email,
        phone: user.phone,
        password_hash: await hashPassword(user.password),
        system_role: SystemRole.CUSTOMER,
        email_verified_at: verified ? now : null,
        created_at: now,
        updated_at: now,
        deleted_at: null,
    });
}

function lastOtpFor(email: string): string {
    const message = [...mailbox.sent].reverse().find((mail) => mail.to === email);
    const match = message?.html.match(OTP_PATTERN);
    if (!match) throw new Error(`No OTP email for ${email}`);
    return match[1];
}

function cookies(res: request.Response): string[] {
    const header = res.headers["set-cookie"] as unknown as string[] | undefined;
    return header ?? [];
}

function cookieValue(res: request.Response, name: string): string | undefined {
    const raw = cookies(res).find((c) => c.startsWith(`${name}=`));
    return raw?.split(";")[0].slice(name.length + 1);
}

// Rate-limit keys are per client IP + email; supertest connects from loopback in one of these forms.
const LOOPBACK_IPS = ["::ffff:127.0.0.1", "127.0.0.1", "::1"];
async function resetRateLimit(limiter: string, email: string) {
    for (const ip of LOOPBACK_IPS) {
        await cacheProvider.del(`rate-limit:${limiter}:${ip}:${email}`);
    }
}

async function loginAgent(user: ReturnType<typeof identity>) {
    const agent = request.agent(app);
    const res = await agent.post("/api/auth/login").send({email: user.email, password: user.password});
    expect(res.statusCode).toBe(HttpStatus.OK);
    return {agent, refreshToken: cookieValue(res, "refresh_token")!};
}

beforeEach(async () => {
    await truncateAll();
    mailbox.reset();
});

afterAll(async () => {
    await db.destroy();
    await cacheProvider.close();
});

describe("register and email verification", () => {
    it("AC1: register creates an unverified customer, emails a code and sets no cookies", async () => {
        const user = identity();
        const res = await request(app).post("/api/auth/register").send(user);

        expect(res.statusCode).toBe(HttpStatus.CREATED);
        expect(res.body.data).toMatchObject({verificationRequired: true, user: {email: user.email, emailVerified: false, systemRole: SystemRole.CUSTOMER}});
        expect(cookies(res)).toHaveLength(0);
        expect(lastOtpFor(user.email)).toMatch(/^\d{6}$/);
    });

    it("rejects a client-supplied role and duplicate emails", async () => {
        const user = identity();
        const withRole = await request(app).post("/api/auth/register").send({...user, role: SystemRole.ADMIN});
        expect(withRole.statusCode).toBe(HttpStatus.BAD_REQUEST);

        await request(app).post("/api/auth/register").send(user);
        const duplicate = await request(app).post("/api/auth/register").send(user);
        expect(duplicate.statusCode).toBe(HttpStatus.CONFLICT);
        expect(duplicate.body.error.code).toBe(ErrorCode.USER_ALREADY_EXISTS);
    });

    it("AC2: the right code verifies the email, starts a session and /me returns the user", async () => {
        const user = identity();
        await request(app).post("/api/auth/register").send(user);
        const agent = request.agent(app);

        const res = await agent.post("/api/auth/verify-email").send({email: user.email, otp: lastOtpFor(user.email)});

        expect(res.statusCode).toBe(HttpStatus.OK);
        expect(res.body.data.user.emailVerified).toBe(true);
        const me = await agent.get("/api/user/me");
        expect(me.statusCode).toBe(HttpStatus.OK);
        expect(me.body.data.email).toBe(user.email);
    });

    it("AC5: five wrong codes lock the code, even for the right code, until a new one is sent", async () => {
        const user = identity();
        await request(app).post("/api/auth/register").send(user);
        const otp = lastOtpFor(user.email);
        const wrong = otp === "000000" ? "111111" : "000000";

        for (let i = 0; i < 4; i++) {
            const res = await request(app).post("/api/auth/verify-email").send({email: user.email, otp: wrong});
            expect(res.body.error.code).toBe(ErrorCode.INVALID_OTP);
        }
        const fifth = await request(app).post("/api/auth/verify-email").send({email: user.email, otp: wrong});
        expect(fifth.statusCode).toBe(HttpStatus.FORBIDDEN);
        expect(fifth.body.error.code).toBe(ErrorCode.OTP_LOCKED);

        // Isolate the OTP lock from the per-IP rate limit (same threshold); the limit has its own test below.
        await resetRateLimit("verify-email", user.email);
        const right = await request(app).post("/api/auth/verify-email").send({email: user.email, otp});
        expect(right.body.error.code).toBe(ErrorCode.OTP_LOCKED);

        await request(app).post("/api/auth/resend-verification").set(HTTP_HEADERS.IDEMPOTENCY_KEY, `k-${Date.now()}`).send({email: user.email});
        await resetRateLimit("verify-email", user.email);
        const fresh = await request(app).post("/api/auth/verify-email").send({email: user.email, otp: lastOtpFor(user.email)});
        expect(fresh.statusCode).toBe(HttpStatus.OK);
    });

    it("rate-limits verification attempts per IP and email", async () => {
        const user = identity();
        await request(app).post("/api/auth/register").send(user);
        const attempts = Number(process.env.LOGIN_RATE_LIMIT_MAX_ATTEMPTS);
        for (let i = 0; i < attempts; i++) {
            await request(app).post("/api/auth/verify-email").send({email: user.email, otp: "000000"});
        }

        const blocked = await request(app).post("/api/auth/verify-email").send({email: user.email, otp: lastOtpFor(user.email)});

        expect(blocked.statusCode).toBe(HttpStatus.TOO_MANY_REQUESTS);
        expect(blocked.body.error.code).toBe(ErrorCode.RATE_LIMITED);
    });

    it("AC12: resend-verification answers the same for unknown, unverified and verified emails", async () => {
        const unverified = identity();
        const verified = identity();
        await insertUser(unverified, false);
        await insertUser(verified, true);

        const responses = await Promise.all(
            ["nobody@example.test", unverified.email, verified.email].map((email, i) =>
                request(app).post("/api/auth/resend-verification").set(HTTP_HEADERS.IDEMPOTENCY_KEY, `r-${Date.now()}-${i}`).send({email})),
        );

        for (const res of responses) {
            expect(res.statusCode).toBe(HttpStatus.OK);
            expect(res.body.data).toEqual(responses[0].body.data);
        }
        expect(mailbox.sent.map((mail) => mail.to)).toEqual([unverified.email]);
    });
});

describe("login", () => {
    it("AC3: a verified password on an unverified account returns EMAIL_NOT_VERIFIED and no cookies", async () => {
        const user = identity();
        await insertUser(user, false);

        const res = await request(app).post("/api/auth/login").send({email: user.email, password: user.password});

        expect(res.statusCode).toBe(HttpStatus.FORBIDDEN);
        expect(res.body.error.code).toBe(ErrorCode.EMAIL_NOT_VERIFIED);
        expect(cookies(res)).toHaveLength(0);
    });

    it("AC4: unknown email and wrong password return the same error", async () => {
        const user = identity();
        await insertUser(user);

        const unknown = await request(app).post("/api/auth/login").send({email: "nobody@example.test", password: "x"});
        const wrong = await request(app).post("/api/auth/login").send({email: user.email, password: "wrong"});

        expect(unknown.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect(wrong.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect(unknown.body.error.code).toBe(ErrorCode.INVALID_CREDENTIALS);
        expect(wrong.body.error.code).toBe(ErrorCode.INVALID_CREDENTIALS);
    });

    it("AC13 + cookies: sets httpOnly cookies with the right paths and never returns tokens in the body", async () => {
        const user = identity();
        await insertUser(user);

        const res = await request(app).post("/api/auth/login").send({email: user.email, password: user.password});

        expect(JSON.stringify(res.body)).not.toMatch(/passwordHash|password_hash|accessToken|refreshToken/);
        const set = cookies(res);
        const access = set.find((c) => c.startsWith("access_token="))!;
        const refresh = set.find((c) => c.startsWith("refresh_token="))!;
        const hint = set.find((c) => c.startsWith("session="))!;
        for (const cookie of [access, refresh, hint]) {
            expect(cookie).toMatch(/HttpOnly/i);
            expect(cookie).toMatch(/SameSite=Lax/i);
        }
        expect(access).toMatch(/Path=\/(;|$)/);
        expect(refresh).toMatch(/Path=\/api\/auth/);
        expect(hint).toMatch(/^session=1;/);
    });

    it("rate-limits repeated login attempts", async () => {
        const user = identity();
        await insertUser(user);
        const attempts = Number(process.env.LOGIN_RATE_LIMIT_MAX_ATTEMPTS);
        for (let i = 0; i < attempts; i++) {
            await request(app).post("/api/auth/login").send({email: user.email, password: "wrong"});
        }

        const blocked = await request(app).post("/api/auth/login").send({email: user.email, password: user.password});

        expect(blocked.statusCode).toBe(HttpStatus.TOO_MANY_REQUESTS);
        expect(blocked.headers[HTTP_HEADERS.RETRY_AFTER.toLowerCase()]).toBeDefined();
    });
});

describe("refresh token rotation", () => {
    it("AC6: refresh rotates both cookies and marks the old token used", async () => {
        const user = identity();
        await insertUser(user);
        const {agent, refreshToken} = await loginAgent(user);

        const res = await agent.post("/api/auth/refresh");

        expect(res.statusCode).toBe(HttpStatus.OK);
        const rotated = cookieValue(res, "refresh_token");
        expect(rotated).toBeDefined();
        expect(rotated).not.toBe(refreshToken);
        const rows = await db("refresh_tokens").select("used_at").orderBy("id");
        expect(rows).toHaveLength(2);
        expect(rows[0].used_at).not.toBeNull();
        expect(rows[1].used_at).toBeNull();
    });

    it("AC7: reusing a rotated token after the grace window revokes the whole family", async () => {
        const user = identity();
        await insertUser(user);
        const {agent, refreshToken: stolen} = await loginAgent(user);
        await agent.post("/api/auth/refresh");
        // Simulate time passing beyond the grace window.
        await db("refresh_tokens").whereNotNull("used_at").update({used_at: new Date(Date.now() - 60 * 60 * 1000)});

        const replay = await request(app).post("/api/auth/refresh").set("Cookie", `refresh_token=${stolen}`);
        const legit = await agent.post("/api/auth/refresh");

        expect(replay.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect(legit.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        const revoked = await db("refresh_tokens").select("revoked_reason");
        expect(revoked.every((row) => row.revoked_reason === "reuse_detected")).toBe(true);
    });

    it("a parallel reuse inside the grace window is rejected without revoking the family", async () => {
        const user = identity();
        await insertUser(user);
        const {agent, refreshToken: original} = await loginAgent(user);
        await agent.post("/api/auth/refresh");

        const parallel = await request(app).post("/api/auth/refresh").set("Cookie", `refresh_token=${original}`);
        const legit = await agent.post("/api/auth/refresh");

        expect(parallel.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect(legit.statusCode).toBe(HttpStatus.OK);
    });

    it("AC8: an idle-expired or absolutely-expired session cannot refresh and cookies are cleared", async () => {
        const user = identity();
        await insertUser(user);
        const {agent} = await loginAgent(user);
        await db("refresh_tokens").update({family_expires_at: new Date(Date.now() - 1000)});

        const res = await agent.post("/api/auth/refresh");

        expect(res.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect(res.body.error.code).toBe(ErrorCode.NOT_AUTHENTICATED);
        expect(cookies(res).some((c) => c.startsWith("refresh_token=;"))).toBe(true);
    });

    it("refresh without a cookie returns 401", async () => {
        const res = await request(app).post("/api/auth/refresh");
        expect(res.statusCode).toBe(HttpStatus.UNAUTHORIZED);
    });
});

describe("logout", () => {
    it("AC9: logout revokes the session and clears cookies; logout without cookies is 204", async () => {
        const user = identity();
        await insertUser(user);
        const {agent} = await loginAgent(user);

        const res = await agent.post("/api/auth/logout");
        const after = await agent.post("/api/auth/refresh");
        const anonymous = await request(app).post("/api/auth/logout");

        expect(res.statusCode).toBe(HttpStatus.NO_CONTENT);
        expect(cookies(res).some((c) => c.startsWith("access_token=;"))).toBe(true);
        expect(after.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect(anonymous.statusCode).toBe(HttpStatus.NO_CONTENT);
    });

    it("AC10: logout-all ends every device's session", async () => {
        const user = identity();
        await insertUser(user);
        const phone = await loginAgent(user);
        const laptop = await loginAgent(user);

        const res = await laptop.agent.post("/api/auth/logout-all");

        expect(res.statusCode).toBe(HttpStatus.NO_CONTENT);
        expect((await phone.agent.post("/api/auth/refresh")).statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect((await laptop.agent.post("/api/auth/refresh")).statusCode).toBe(HttpStatus.UNAUTHORIZED);
    });

    it("logout-all requires authentication", async () => {
        const res = await request(app).post("/api/auth/logout-all");
        expect(res.statusCode).toBe(HttpStatus.UNAUTHORIZED);
    });
});

describe("forgot and reset password", () => {
    it("AC11 + AC12: reset with the emailed code changes the password and revokes all sessions", async () => {
        const user = identity();
        await insertUser(user);
        const {agent} = await loginAgent(user);

        const forget = await request(app).post("/api/auth/forget-password").set(HTTP_HEADERS.IDEMPOTENCY_KEY, `f-${Date.now()}`).send({email: user.email});
        expect(forget.statusCode).toBe(HttpStatus.OK);
        const reset = await request(app).post("/api/auth/reset-password").send({email: user.email, otp: lastOtpFor(user.email), newPassword: NEW_PASSWORD});

        expect(reset.statusCode).toBe(HttpStatus.OK);
        expect((await agent.post("/api/auth/refresh")).statusCode).toBe(HttpStatus.UNAUTHORIZED);
        const oldLogin = await request(app).post("/api/auth/login").send({email: user.email, password: PASSWORD});
        const newLogin = await request(app).post("/api/auth/login").send({email: user.email, password: NEW_PASSWORD});
        expect(oldLogin.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect(newLogin.statusCode).toBe(HttpStatus.OK);
    });

    it("does not reveal whether an email is registered and requires an idempotency key", async () => {
        const unknown = await request(app).post("/api/auth/forget-password").set(HTTP_HEADERS.IDEMPOTENCY_KEY, `u-${Date.now()}`).send({email: "nobody@example.test"});
        const missingKey = await request(app).post("/api/auth/forget-password").send({email: "nobody@example.test"});

        expect(unknown.statusCode).toBe(HttpStatus.OK);
        expect(mailbox.sent).toHaveLength(0);
        expect(missingKey.statusCode).toBe(HttpStatus.BAD_REQUEST);
        expect(missingKey.body.error.code).toBe(ErrorCode.IDEMPOTENCY_KEY_REQUIRED);
    });

    it("a reset code works only once", async () => {
        const user = identity();
        await insertUser(user);
        await request(app).post("/api/auth/forget-password").set(HTTP_HEADERS.IDEMPOTENCY_KEY, `o-${Date.now()}`).send({email: user.email});
        const otp = lastOtpFor(user.email);

        await request(app).post("/api/auth/reset-password").send({email: user.email, otp, newPassword: NEW_PASSWORD});
        const again = await request(app).post("/api/auth/reset-password").send({email: user.email, otp, newPassword: "An0ther!Passw0rd"});

        expect(again.statusCode).toBe(HttpStatus.UNAUTHORIZED);
        expect(again.body.error.code).toBe(ErrorCode.INVALID_OTP);
    });
});

describe("GET /api/health", () => {
    it("reports database and redis as up", async () => {
        const res = await request(app).get("/api/health");

        expect(res.statusCode).toBe(HttpStatus.OK);
        expect(res.body.dependencies).toEqual({database: "up", redis: "up"});
    });
});
