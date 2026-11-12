import type { NextConfig } from "next";

/**
 * Next.js configuration.
 *
 * Keep this file focused on build/runtime plumbing only. Anything that can live
 * in application code (feature flags, API base URLs, route maps) belongs in
 * `src/config` so it stays typed and testable.
 */

function uploadRemotePattern(): NonNullable<NextConfig["images"]>["remotePatterns"] {
  const raw = process.env.NEXT_PUBLIC_UPLOAD_BASE_URL?.trim() || "http://localhost:8080/uploads";

  try {
    const url = new URL(raw);
    return [
      {
        protocol: url.protocol === "https:" ? "https" : "http",
        hostname: url.hostname,
        ...(url.port ? { port: url.port } : {}),
        pathname: "/**",
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: uploadRemotePattern(),
  },
};

export default nextConfig;
