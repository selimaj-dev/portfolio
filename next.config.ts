import type { NextConfig } from "next";

const devHost = process.env.PORTFOLIO_DEV_HOST?.trim();

const nextConfig: NextConfig = {
  allowedDevOrigins: devHost ? [devHost] : undefined,
  cacheComponents: true,
  partialPrefetching: true,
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
