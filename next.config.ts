import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fija la raíz del workspace (hay otros lockfiles en carpetas superiores).
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
