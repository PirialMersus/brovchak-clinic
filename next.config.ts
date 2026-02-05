import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "export",
  images: {
    unoptimized: true,
  },
  // For GitHub Pages - set basePath to your repo name
  // basePath: "/brovchak-clinic",
  // assetPrefix: "/brovchak-clinic/",
  trailingSlash: true,
};

export default nextConfig;
