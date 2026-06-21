import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the build root explicit so Turbopack does not infer a parent
  // workspace from lockfiles outside this project.
  turbopack: {
    root: path.resolve("."),
  },
};

export default nextConfig;
