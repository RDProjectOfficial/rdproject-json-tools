/**
 * Available log levels for LoggerUtil.
 * @readonly
 * @enum {number}
 */
const LOG_LEVELS = {
  ERROR: 0,
  WARN: 1,
  INFO: 2,
  DEBUG: 3,
};

/**
 * Logger utility class for customizable log output.
 */
export default class LoggerUtil {
  /**
   * Creates a new logger with the given log level.
   * @param {number} [logLevel=LOG_LEVELS.INFO] - Initial log level.
   */
  constructor(logLevel = LOG_LEVELS.INFO) {
    this.logLevel = logLevel;
  }

  /**
   * Sets the logger's active log level.
   * @param {number} level - Log level from LOG_LEVELS.
   */
  setLogLevel(level) { this.logLevel = level; }

  /**
   * Logs errors if log level allows.
   * @param {...any} args - Arguments to pass to console.error.
   */
  error(...args) { if (this.logLevel >= LOG_LEVELS.ERROR) console.error('[ERROR]', ...args); }

  /**
   * Logs warnings if log level allows.
   * @param {...any} args - Arguments to pass to console.warn.
   */
  warn(...args) { if (this.logLevel >= LOG_LEVELS.WARN) console.warn('[WARN]', ...args); }

  /**
   * Logs info messages if log level allows.
   * @param {...any} args - Arguments to pass to console.info.
   */
  info(...args) { if (this.logLevel >= LOG_LEVELS.INFO) console.info('[INFO]', ...args); }

  /**
   * Logs debug messages if log level allows.
   * @param {...any} args - Arguments to pass to console.debug.
   */
  debug(...args) { if (this.logLevel >= LOG_LEVELS.DEBUG) console.debug('[DEBUG]', ...args); }
}

/**
 * Singleton instance of LoggerUtil with default INFO log level.
 * @type {LoggerUtil}
 */
export const logger = new LoggerUtil();

/**
 * Exported log levels for external use.
 * @type {typeof LOG_LEVELS}
 */
export { LOG_LEVELS };