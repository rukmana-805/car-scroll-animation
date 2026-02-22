import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/car-scroll-animation",
  assetPrefix: "/car-scroll-animation/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;