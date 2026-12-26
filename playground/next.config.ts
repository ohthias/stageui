import path from "node:path";
import type { NextConfig } from "next";

const config: NextConfig = {
  // O código da biblioteca fica um nível acima da vitrine.
  turbopack: { root: path.resolve(__dirname, "..") },
};

export default config;
