import pino from "pino";

const nodeEnv = process.env.NODE_ENV ?? "development";
const level =
  process.env.LOG_LEVEL ??
  (nodeEnv === "test"
    ? "silent"
    : nodeEnv === "production"
      ? "info"
      : "debug");

export const logger = pino({ level });
