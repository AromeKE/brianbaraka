import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Performance Reporting Bootcamp: clean URL for public/training.html
      { source: "/training", destination: "/training.html" },
    ];
  },
};

export default nextConfig;
