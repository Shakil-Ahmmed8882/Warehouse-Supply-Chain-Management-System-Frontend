import type { NextConfig } from "next";
import { parseProxyTarget } from "./src/configs/proxy_target";

// Throws at build and dev start when API_PROXY_TARGET is not a valid http(s) origin.
const apiProxyTarget = parseProxyTarget(process.env.API_PROXY_TARGET);

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Development only: its default corner covers the account button of the workspace.
  devIndicators: { position: "bottom-right" },
  // Same-origin proxy: the browser only talks to the frontend origin, so the session cookie is
  // first-party. The same rule must exist in production hosting.
  async rewrites() {
    return [
      { source: "/api/v1/:path*", destination: `${apiProxyTarget}/api/v1/:path*` },
      // The return address registered at Google for the shared demo client (GOOGLE_REDIRECT_URI in
      // the backend).
      {
        source: "/api/auth/callback/google",
        destination: `${apiProxyTarget}/api/v1/auth/callback/google`,
      },
    ];
  },
  // The confirmation email of the backend returns to `/login?verified=1`; screen 2.2 answers it.
  async redirects() {
    return [
      {
        source: "/login",
        has: [{ type: "query", key: "verified" }],
        destination: "/verify-email",
        permanent: false,
      },
    ];
  },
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
