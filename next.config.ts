import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The year book is a set of static pages in public/yearbook-2026
  async rewrites() {
    return [
      { source: '/yearbook-2026', destination: '/yearbook-2026/index.html' },
      { source: '/yearbook-2026/:page([a-z0-9-]+)', destination: '/yearbook-2026/:page.html' },
    ];
  },
};

export default nextConfig;
