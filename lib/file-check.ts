import type { WordKey } from "./words";

const MAX_BYTES = 20 * 1024 * 1024;

/** Returns the message for the first problem, or null when the file can be used. */
export function fileProblem(file: { name: string; size: number }): WordKey | null {
  if (!/\.(pdf|docx?)$/i.test(file.name)) return "fileType";
  if (file.size === 0) return "fileEmpty";
  if (file.size > MAX_BYTES) return "fileBig";
  return null;
}
