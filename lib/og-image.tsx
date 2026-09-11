import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

type OgContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
};

// Layout único das imagens de compartilhamento (Open Graph e Twitter).
export function renderOgImage({ eyebrow, title, subtitle, footer }: OgContent) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#09090b",
        color: "#ececee",
        padding: 80,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 24,
          color: "#72e4ac",
          marginBottom: 35,
        }}
      >
        {eyebrow}
      </div>
      <div style={{ display: "flex", fontSize: 90, fontWeight: 700 }}>
        {title}
      </div>
      <div style={{ display: "flex", fontSize: 36, marginTop: 20 }}>
        {subtitle}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 25,
          color: "#a1a1aa",
          marginTop: 45,
        }}
      >
        {footer}
      </div>
    </div>,
    ogSize,
  );
}
