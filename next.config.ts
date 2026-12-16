import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Amplify Hosting serves Next.js SSR natively; keep config minimal so the
  // same build runs locally and on Amplify's free (Basic) tier.
  poweredByHeader: false,
};

export default nextConfig;
