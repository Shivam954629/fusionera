import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["html5-qrcode", "@resvg/resvg-js", "satori"],
};

export default nextConfig;
