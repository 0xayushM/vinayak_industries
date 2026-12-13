import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  // proxy.ts strips trailing slashes itself, after mapping old WordPress
  // addresses, so every old URL reaches its new page in one hop.
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vinayaktechnoplast.com',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
};

export default nextConfig;
