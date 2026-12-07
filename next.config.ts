import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Daraja Plus training hub: clean URL for public/darajaplus-trainings.html
      { source: "/darajaplus-trainings", destination: "/darajaplus-trainings.html" },
    ];
  },
  async redirects() {
    return [
      // Old training links point to the new address
      { source: "/training", destination: "/darajaplus-trainings", permanent: false },
      { source: "/training.html", destination: "/darajaplus-trainings", permanent: false },
      { source: "/training/:file*", destination: "/darajaplus-trainings/:file*", permanent: false },
    ];
  },
};

export default nextConfig;
