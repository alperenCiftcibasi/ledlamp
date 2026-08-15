import { ImageResponse } from "next/og";

import { site } from "@/lib/site.config";

export const alt = `${site.name} — LED tabela, kutu harf ve pleksi uygulamaları`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Sosyal paylaşım görseli.
 * Logo SVG'si ImageResponse içinde kullanılamadığı için wordmark burada
 * marka renkleriyle metin olarak kuruluyor.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #2c2c2e 0%, #231f20 55%, #112b45 100%)",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", height: 10, width: 260 }}>
          {["#eb4339", "#f5952a", "#f7eb3d", "#8ac342", "#109549", "#22a9a0", "#1973b8"].map(
            (color) => (
              <div key={color} style={{ flex: 1, background: color }} />
            ),
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700, color: "#ffffff" }}>
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 8,
              fontSize: 26,
              letterSpacing: 4,
              color: "#5ab0e6",
            }}
          >
            PROJE · TASARIM · UYGULAMA
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              maxWidth: 880,
              fontSize: 34,
              lineHeight: 1.35,
              color: "#d9d9db",
            }}
          >
            LED tabela, kutu harf, paslanmaz krom ve pleksi uygulamaları — tasarımdan montaja kendi
            atölyemizde.
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#929296" }}>
          {site.url.replace("https://", "")}
        </div>
      </div>
    ),
    size,
  );
}
