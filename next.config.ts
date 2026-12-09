import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["imapflow", "mailparser", "unpdf", "pdf-lib"],
  async rewrites() {
    return [{ source: "/xmas", destination: "/xmas.html" }];
  },
  experimental: {
    serverActions: { bodySizeLimit: "25mb" },
  },
};

export default nextConfig;
