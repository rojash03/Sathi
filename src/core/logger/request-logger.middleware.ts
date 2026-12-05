import { pinoHttp } from "pino-http";
import { logger } from "../logger/logger.js";

export const requestLogger = pinoHttp({
  logger,

  customLogLevel: (_req, res, error) => {
    if (error || res.statusCode >= 500) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },

  serializers: {
    req: (req) => ({
      id: req.id,
      method: req.method,
      url: typeof req.url === "string" ? req.url.split("?")[0] : undefined,
    }),

    res: (res) => ({
      statusCode: res.statusCode,
    }),
  },
});
