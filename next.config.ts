import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/blog", destination: "/reflections", permanent: true },
      { source: "/blog/:slug", destination: "/reflections/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
