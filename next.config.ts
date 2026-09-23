import type { NextConfig } from "next";

/**
 * Next.js configuration.
 *
 * Keep this file focused on build/runtime plumbing only. Anything that can live
 * in application code (feature flags, API base URLs, route maps) belongs in
 * `src/config` so it stays typed and testable.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Local brand assets are served from `public/`. Add `remotePatterns` here
    // once avatars / uploaded media start coming from the backend.
    remotePatterns: [],
  },
};

export default nextConfig;
