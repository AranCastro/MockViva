import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The app may ask for the microphone. Nothing else, and no page inside it, may.
  headers: async () => [
    { source: "/:path*", headers: [{ key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=()" }] },
  ],
};

export default config;
