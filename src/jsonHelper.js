import fs from "fs/promises";
import { logger } from "./LoggerUtil";

/**
 * Asynchronously reads a JSON file.
 * If the file does not exist, returns the fallback value (defaults to an empty array).
 *
 * @param {string} filePath - Path to the JSON file.
 * @param {any} [fallback=[]] - Value to return if the file does not exist or an error occurs.
 * @returns {Promise<any>} The parsed data from the file, or the fallback value.
 */
export async function readJsonFile(filePath, fallback = []) {
    try {
      const data = await fs.readFile(filePath, "utf8");
      return JSON.parse(data);
    } catch (err) {
      // ENOENT means the file doesn't exist (not an error in this case)
      if (err.code === "ENOENT") return fallback;
      logger.error("JSON read error:", err);
      return fallback;
    }
  }
  
  /**
   * Asynchronously writes data to a JSON file.
   *
   * @async
   * @param {string} filePath - Path to the JSON file.
   * @param {any} data - Data to serialize and write.
   * @returns {Promise<void>}
   */
  export async function writeJsonFile(filePath, data) {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
  }