import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The minimal design became the home page; send its old address there.
  async redirects() {
    return [{ source: "/minimal", destination: "/", permanent: false }];
  },
};

export default nextConfig;
