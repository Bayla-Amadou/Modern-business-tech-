import { ImageResponse } from "next/og";
import { fr } from "@/content/fr";

export const alt = fr.meta.home.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a0a0a", color: "#fff", padding: 80 }}>
        <div style={{ fontSize: 36 }}>MBTG Lab</div>
        <div style={{ fontSize: 60, lineHeight: 1.15, maxWidth: 900 }}>{fr.home.title}</div>
      </div>
    ),
    size,
  );
}
