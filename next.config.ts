import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" },
    ],
    localPatterns: [{ pathname: "/api/uploads/**" }, { pathname: "/images/**" }],
  },
  // Main landing page = approved Inked & Infused reference (exact build, served as static HTML).
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/landing-reference/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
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
