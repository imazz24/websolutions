import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export — deploys to any static host (Vercel, Netlify, S3, GH Pages).
  output: "export",
  // Required for `output: export` since there is no image optimization server.
  images: {
    unoptimized: true,
  },
  // Cleaner static URLs (each route becomes its own folder/index.html).
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
