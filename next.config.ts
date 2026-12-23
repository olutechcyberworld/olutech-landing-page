import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The root marketing site is intentionally independent of the service apps.
  webpack: (config) => {
    // Bundle Markdown files as plain text so no file is read at request time.
    config.module.rules.push({ test: /\.md$/, type: "asset/source" });
    return config;
  }
};

export default nextConfig;
