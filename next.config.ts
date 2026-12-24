import type { NextConfig } from "next";

const config: NextConfig = {
  // Plain files, so GitHub Pages can host it.
  output: "export",
  // Pages serves this repo under /my-website. The deploy workflow sets this.
  basePath: process.env.PAGES_BASE_PATH || undefined,
};

export default config;
