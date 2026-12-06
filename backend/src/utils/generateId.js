import { v4 as uuidv4 } from "uuid";

/**
 * Generate unique ID with prefix, capped at 36 characters to fit VARCHAR(36)
 * Example: generateId("book") -> "book-a1b2c3d4e5f67890123456789012"
 */
export function generateId(prefix = "id") {
  const cleanUuid = uuidv4().replace(/-/g, "");
  const maxUuidLen = 35 - prefix.length;
  return `${prefix}-${cleanUuid.slice(0, maxUuidLen)}`;
}
