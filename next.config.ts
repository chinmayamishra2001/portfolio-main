import type { NextConfig } from "next";

/**
 * Two build targets:
 *  - static (default): `next build` → ./out, for GitHub Pages or any static host.
 *  - server: `npm run build:server` → Node server with the /api/contact route enabled.
 *
 * The contact API lives in `route.server.ts`; it is only picked up when the
 * "server.ts" page extension is enabled, so the static export never sees it.
 */
const isServer = process.env.DEPLOY_TARGET === "server";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: isServer ? undefined : "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: isServer ? ["tsx", "ts", "server.ts"] : ["tsx", "ts"],
  env: {
    NEXT_PUBLIC_CONTACT_API: isServer ? "1" : "",
  },
  reactStrictMode: true,
  // Pin the project root (a stray lockfile in a parent folder otherwise confuses Next).
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
