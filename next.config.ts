import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/archisell-homepage-preview",
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: "/archisell-homepage-preview" },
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
