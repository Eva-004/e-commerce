import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "cdn.dummyjson.com",
    },
  ],
},

};

export default nextConfig;
