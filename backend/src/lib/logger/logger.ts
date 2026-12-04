import {env} from "../config/env";
import {getRequestContext} from "../correlation/request-context";
import {LOG_LEVEL_SEVERITY, LogLevel} from "./log-levels";

export type LogMetadata = Record<string, unknown>;

const SERVICE_NAME = "dafa-backend";
const REDACTED = "[REDACTED]";
const SENSITIVE_KEY_PATTERN = /pass(word)?|secret|token|otp|authorization|cookie|api[-_]?key/i;
const MAX_REDACTION_DEPTH = 5;

function serializeError(error: Error): LogMetadata {
    return {name: error.name, message: error.message, stack: error.stack};
}

function redact(value: unknown, depth = 0): unknown {
    if (value instanceof Error) return serializeError(value);
    if (value === null || typeof value !== "object" || depth >= MAX_REDACTION_DEPTH) return value;
    if (Array.isArray(value)) return value.map((item) => redact(item, depth + 1));

    const output: LogMetadata = {};
    for (const [key, item] of Object.entries(value)) {
        output[key] = SENSITIVE_KEY_PATTERN.test(key) ? REDACTED : redact(item, depth + 1);
    }
    return output;
}

/**
 * Structured JSON logger: one line per entry with level, ISO-8601 UTC timestamp, service,
 * correlation ID (from the request context) and metadata. Sensitive keys are redacted.
 * Writes to stdout/stderr so the platform log collector can ship the lines.
 */
export class Logger {
    constructor(private readonly minLevel: LogLevel = env.logLevel) {}

    log(level: LogLevel, message: string, metadata: LogMetadata = {}): void {
        if (LOG_LEVEL_SEVERITY[level] < LOG_LEVEL_SEVERITY[this.minLevel]) {
            return;
        }
        const context = getRequestContext();
        const entry = {
            timestamp: new Date().toISOString(),
            level,
            service: SERVICE_NAME,
            message,
            correlationId: context?.correlationId,
            userId: context?.userId,
            ...(redact(metadata) as LogMetadata),
        };
        const line = `${JSON.stringify(entry)}\n`;
        if (level === "error") {
            process.stderr.write(line);
        } else {
            process.stdout.write(line);
        }
    }

    debug(message: string, metadata?: LogMetadata): void {
        this.log("debug", message, metadata);
    }

    info(message: string, metadata?: LogMetadata): void {
        this.log("info", message, metadata);
    }

    warn(message: string, metadata?: LogMetadata): void {
        this.log("warn", message, metadata);
    }

    error(message: string, metadata?: LogMetadata): void {
        this.log("error", message, metadata);
    }
}

export const logger = new Logger();
