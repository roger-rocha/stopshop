import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/legacy-redirects";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@libsql/client", "libsql"],
  async redirects() {
    return legacyRedirects();
  },
  async headers() {
    // Arquivos de public/ não têm hash no nome; sem isso a Vercel manda
    // max-age=0. Uma semana de cache, revalidando em segundo plano.
    const publicAssetCache = [
      { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
    ];
    return [
      { source: "/images/:path*", headers: publicAssetCache },
      { source: "/logos/:path*", headers: publicAssetCache },
      { source: "/logo.png", headers: publicAssetCache },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // 60 para fotos sob overlays escuros (diferença invisível), 75 é o padrão.
    qualities: [60, 75],
    // Sem 3840w: nenhuma imagem do site precisa de largura 4K.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.stopshop.com.br",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
};

export default nextConfig;
