import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Internal training hub: clean URL for public/darajaplus-trainings.html
      { source: "/darajaplus-trainings", destination: "/darajaplus-trainings.html" },
    ];
  },
};

export default nextConfig;
