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
  // Allow turf photos from Unsplash in <Image />
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" }, // demo user photos
      { protocol: "https", hostname: "lh3.googleusercontent.com" }, // Google profile photos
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
