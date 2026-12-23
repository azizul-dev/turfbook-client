import type { NextConfig } from "next";

// Where the Express API runs. Locally http://localhost:5050, on Vercel the deployed server URL.
const API_URL = process.env.API_URL ?? "http://localhost:5050";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // The browser calls /api/... on our own domain, and Next.js forwards it to the API.
  // So the login cookie belongs to our domain (first-party), and there are no CORS problems.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },
  // Which image hosts <Image /> may load from
  images: {
    remotePatterns: [
      // Owners can use a photo from any https website, so any https host is allowed.
      // (A host missing here would crash every page that shows that turf.)
      { protocol: "https", hostname: "**" },
    ],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
