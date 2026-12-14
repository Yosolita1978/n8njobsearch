import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel allows only one domain redirect per project (used for
  // n8nacademy.vercel.app), so the oldest address is redirected here.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "n8njobsearch.vercel.app" }],
        destination: "https://workflowclub.vercel.app/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
