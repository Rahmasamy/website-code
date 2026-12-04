import {addDuration, durationToMs, durationToSeconds, msToMinutes, toMs, toSeconds} from "../../pkg/utils/time";

describe("time utilities", () => {
    it("converts units to milliseconds and seconds", () => {
        expect(toMs(1, 's')).toBe(1_000);
        expect(toMs(2, 'm')).toBe(120_000);
        expect(toSeconds(1, 'h')).toBe(3_600);
        expect(toSeconds(1, 'd')).toBe(86_400);
    });

    it("parses duration strings", () => {
        expect(durationToMs("15m")).toBe(900_000);
        expect(durationToSeconds("7d")).toBe(604_800);
        expect(msToMinutes(durationToMs("10m"))).toBe(10);
    });

    it.each(["", "15", "m", "1.5h", "10 minutes", "-1h"])("rejects invalid duration %p", (input) => {
        expect(() => durationToMs(input)).toThrow();
    });

    it("adds a duration without mutating the input date", () => {
        const start = new Date("2026-01-01T00:00:00.000Z");
        const result = addDuration(start, toMs(10, 'm'));

        expect(result.toISOString()).toBe("2026-01-01T00:10:00.000Z");
        expect(start.toISOString()).toBe("2026-01-01T00:00:00.000Z");
    });
});
