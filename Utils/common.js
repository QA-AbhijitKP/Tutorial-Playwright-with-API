import { expect } from "@playwright/test";

/**
 * String format utility
 * @param str - The string template containing placeholders like {0}, {1}, etc.
 * @param args - Values to replace placeholders with
 * @returns Formatted string with placeholders replaced
 */
export const stringFormat = (str: string, ...args: any[]): string =>
  str.replace(/{(\d+)}/g, (match, index) => args[index]?.toString() || "");
