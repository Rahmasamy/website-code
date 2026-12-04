import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiRequest } from "@/shared/api/api-client";
import { ApiError } from "@/shared/types/api-error";

function jsonResponse(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("apiRequest", () => {
  it("returns data from the success envelope and sends same-origin JSON with credentials", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(200, { success: true, data: { id: 1 } }));

    const data = await apiRequest<{ id: number }>("/user/me");

    expect(data).toEqual({ id: 1 });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/user/me");
    expect(init?.credentials).toBe("include");
  });

  it("sends the body, content type and idempotency key", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(200, { success: true, data: { message: "ok" } }));

    await apiRequest("/auth/forget-password", { method: "POST", body: { email: "a@b.c" }, idempotencyKey: "key-1" });

    const init = fetchMock.mock.calls[0][1];
    expect(init?.method).toBe("POST");
    expect(init?.body).toBe(JSON.stringify({ email: "a@b.c" }));
    expect((init?.headers as Record<string, string>)["Idempotency-Key"]).toBe("key-1");
    expect((init?.headers as Record<string, string>)["Content-Type"]).toBe("application/json");
  });

  it("returns undefined for 204 No Content", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));

    await expect(apiRequest("/auth/logout", { method: "POST" })).resolves.toBeUndefined();
  });

  it("throws a typed ApiError from the error envelope, including details, correlation id and retry-after", async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse(
        429,
        { success: false, error: { code: "RATE_LIMITED", message: "Too many attempts", correlationId: "corr-1" } },
        { "Retry-After": "42" },
      ),
    );

    const error = await apiRequest("/auth/login", { method: "POST", body: {} }).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 429, code: "RATE_LIMITED", correlationId: "corr-1", retryAfterSeconds: 42 });
  });

  it("maps network failures to NETWORK_ERROR", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));

    await expect(apiRequest("/user/me")).rejects.toMatchObject({ code: "NETWORK_ERROR", status: 0 });
  });

  it("refreshes once on 401 and retries the original request", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse(401, { success: false, error: { code: "NOT_AUTHENTICATED", message: "x" } }))
      .mockResolvedValueOnce(jsonResponse(200, { success: true, data: { refreshed: true } }))
      .mockResolvedValueOnce(jsonResponse(200, { success: true, data: { id: 7 } }));

    const data = await apiRequest<{ id: number }>("/user/me");

    expect(data).toEqual({ id: 7 });
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual(["/api/user/me", "/api/auth/refresh", "/api/user/me"]);
  });

  it("shares one refresh between concurrent 401 responses", async () => {
    let releaseRefresh: (value: Response) => void = () => undefined;
    fetchMock.mockImplementation((input) => {
      const url = String(input);
      if (url === "/api/auth/refresh") {
        return new Promise<Response>((resolve) => {
          releaseRefresh = resolve;
        });
      }
      const alreadyRefreshed = fetchMock.mock.calls.some(([u]) => String(u) === "/api/auth/refresh");
      return Promise.resolve(
        alreadyRefreshed
          ? jsonResponse(200, { success: true, data: { url } })
          : jsonResponse(401, { success: false, error: { code: "NOT_AUTHENTICATED", message: "x" } }),
      );
    });

    const first = apiRequest("/user/me");
    const second = apiRequest("/customer/addresses");
    await vi.waitFor(() => expect(fetchMock.mock.calls.filter(([u]) => String(u) === "/api/auth/refresh")).toHaveLength(1));
    releaseRefresh(jsonResponse(200, { success: true, data: { refreshed: true } }));

    await expect(Promise.all([first, second])).resolves.toHaveLength(2);
    expect(fetchMock.mock.calls.filter(([u]) => String(u) === "/api/auth/refresh")).toHaveLength(1);
  });

  it("does not try to refresh for auth endpoints (e.g. wrong password)", async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse(401, { success: false, error: { code: "INVALID_CREDENTIALS", message: "x" } }),
    );

    await expect(apiRequest("/auth/login", { method: "POST", body: {} })).rejects.toMatchObject({
      code: "INVALID_CREDENTIALS",
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("throws the original 401 when the refresh fails", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse(401, { success: false, error: { code: "NOT_AUTHENTICATED", message: "x" } }))
      .mockResolvedValueOnce(jsonResponse(401, { success: false, error: { code: "NOT_AUTHENTICATED", message: "x" } }));

    await expect(apiRequest("/user/me")).rejects.toMatchObject({ status: 401, code: "NOT_AUTHENTICATED" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
