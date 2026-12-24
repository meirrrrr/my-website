import type { NextConfig } from "next";

const config: NextConfig = {
  // Plain files, so GitHub Pages can host it.
  output: "export",
  // /books becomes books/index.html, which every plain file host understands.
  trailingSlash: true,
  // Pages serves this repo under /my-website. The deploy workflow sets this.
  basePath: process.env.PAGES_BASE_PATH || undefined,
};

export default config;
