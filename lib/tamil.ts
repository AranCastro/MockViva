/**
 * "Examiner-ஐ" must not break after the hyphen. A word joiner (U+2060) holds
 * the Tamil suffix to the English word without changing how it looks.
 */
const joinText = (s: string) => s.replace(/-(?=[\u0B80-\u0BFF])/g, "-\u2060");

export function keepSuffixes<T>(value: T): T {
  if (typeof value === "string") return joinText(value) as T;
  if (Array.isArray(value)) return value.map(keepSuffixes) as T;
  if (value && typeof value === "object" && !(value instanceof RegExp))
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, keepSuffixes(v)])) as T;
  return value;
}
