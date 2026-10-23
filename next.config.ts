import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 is used by the full-screen showcase, where compression shows most.
    qualities: [75, 90],
  },
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
