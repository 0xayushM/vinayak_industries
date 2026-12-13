import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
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
