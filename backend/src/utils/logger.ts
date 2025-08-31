import { Logger, createLogger, format, transports, addColors } from "winston";

interface CustomLogger extends Logger {
  success(message: string): void;
}

const customLevels = {
  levels: { error: 0, warn: 1, success: 2, info: 3, debug: 4 },
  colors: {
    error: "red",
    warn: "yellow",
    success: "green",
    info: "blue",
    debug: "gray",
  },
};

addColors(customLevels.colors);

const logger: CustomLogger = createLogger({
  levels: customLevels.levels,
  format: format.combine(
    format.colorize({ all: true }),
    format.timestamp({ format: "DD-MM-YYYY HH:mm:ss" }),
    format.printf(
      ({ timestamp, level, message }) =>
        `[${timestamp}] - [${level}]: ${message}`
    )
  ),
  transports: [new transports.Console()],
}) as CustomLogger;

export default logger;

logger.success("success");
logger.info("info");
logger.error("error");
logger.warn("warning (in logger)");
