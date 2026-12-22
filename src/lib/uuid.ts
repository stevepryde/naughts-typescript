import crypto = require("crypto");

/**
 * Generate a RFC 4122 v4 UUID using Node's crypto.randomUUID().
 * Replaces the `uuid` package, which is ESM-only from v11+ and incompatible
 * with this CommonJS TypeScript build.
 */
export function uuidv4(): string {
  return (crypto as unknown as { randomUUID: () => string }).randomUUID();
}
