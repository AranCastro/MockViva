import { expect, it } from "vitest";
import { fileProblem } from "@/lib/file-check";

it.each([
  ["thesis.pdf", 5_000_000, null],
  ["Thesis.DOCX", 20 * 1024 * 1024, null],
  ["photo.jpg", 1000, "fileType"],
  ["thesis.pdf", 0, "fileEmpty"],
  ["thesis.pdf", 20 * 1024 * 1024 + 1, "fileBig"],
])("%s of %i bytes gives %s", (name, size, expected) => {
  expect(fileProblem({ name, size })).toBe(expected);
});
