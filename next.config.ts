import type { NextConfig } from "next";

// Static export: the whole site builds to plain HTML in out/, so it can be
// hosted free on Cloudflare Pages or Netlify. Remove `output` to move to
// server hosting when logged-in features are needed.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
