import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/posts/[slug]/opengraph-image": ["./src/assets/fonts/**/*"],
  },
};

export default nextConfig;
