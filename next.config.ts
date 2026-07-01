import path from "path";
import type { NextConfig } from "next";

/** Keeps serverless file tracing scoped to this app when a parent folder has its own lockfile. */
const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
