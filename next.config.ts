import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Web 100% estática: se genera en `next build` y Cloudflare solo sirve archivos.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};

export default nextConfig;
