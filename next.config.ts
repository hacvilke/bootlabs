import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The app reads the user's session (cookies) in the shared shell on every
  // route, so classic dynamic rendering fits better than cache components.
  cacheComponents: false,
  allowedDevOrigins: ["*.e2b.app"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
