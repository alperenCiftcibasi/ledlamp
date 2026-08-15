import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    // Kullanıcının home dizininde de bir package-lock.json bulunduğu için
    // Turbopack kökü yanlış çıkarabiliyor; proje dizinine sabitliyoruz.
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
