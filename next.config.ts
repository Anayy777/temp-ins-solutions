import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Files in /public are not content-hashed, so they get a week rather than a year.
// Rename a file (e.g. intro-v4.mp4) when replacing it to bust caches immediately.
const publicAssetCache = [
  { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // 90 is used by the full-screen showcase, where compression shows most.
    qualities: [75, 90],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/media/:path*", headers: publicAssetCache },
      { source: "/partners/:path*", headers: publicAssetCache },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
