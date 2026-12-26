import { expect, it } from "vitest";
import config from "@/next.config";

it("sends the security headers with every page", async () => {
  const [all] = await config.headers!();
  const sent = Object.fromEntries(all.headers.map((h) => [h.key, h.value]));
  expect(all.source).toBe("/:path*");
  expect(sent["Content-Security-Policy"]).toMatch(/default-src 'self';.*frame-ancestors 'none'/);
  expect(sent["Content-Security-Policy"]).not.toContain("unsafe-eval");
  expect(sent["Permissions-Policy"]).toContain("microphone=(self)");
  expect(sent["X-Content-Type-Options"]).toBe("nosniff");
  expect(sent["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
  expect(sent["Strict-Transport-Security"]).toMatch(/^max-age=\d+$/);
});
