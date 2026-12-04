export type TimeUnit = 'd' | 'h' | 'm' | 's';

const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

const multipliers: Record<TimeUnit, number> = {
    s: MS_PER_SECOND,
    m: SECONDS_PER_MINUTE * MS_PER_SECOND,
    h: MINUTES_PER_HOUR * SECONDS_PER_MINUTE * MS_PER_SECOND,
    d: HOURS_PER_DAY * MINUTES_PER_HOUR * SECONDS_PER_MINUTE * MS_PER_SECOND,
};

/** Matches durations such as "30s", "10m", "1h", "7d". */
export const DURATION_PATTERN = /^(\d+)([smhd])$/;

export function toMs(value: number, unit: TimeUnit): number {
    return value * multipliers[unit];
}

export function toSeconds(value: number, unit: TimeUnit): number {
    return toMs(value, unit) / MS_PER_SECOND;
}

export function durationToMs(duration: string): number {
    const match = DURATION_PATTERN.exec(duration.trim());
    if (!match) {
        throw new Error(`Invalid duration "${duration}". Expected <number><s|m|h|d>, e.g. "15m".`);
    }
    return toMs(Number(match[1]), match[2] as TimeUnit);
}

export function durationToSeconds(duration: string): number {
    return Math.floor(durationToMs(duration) / MS_PER_SECOND);
}

export function msToMinutes(ms: number): number {
    return Math.floor(ms / multipliers.m);
}

export function addDuration(date: Date, durationMs: number): Date {
    return new Date(date.getTime() + durationMs);
}

export function nowUtc(): Date {
    return new Date();
}
