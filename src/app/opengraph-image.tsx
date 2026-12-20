import { ImageResponse } from "next/og";
import tokens from "@/design-system/tokens/source.json";
const palette = tokens.palette;

export const alt = "Kenichi Shinagawa - Design Systems and AI-Native Developer Platforms";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: palette["deep-forest"],
          color: palette["fog-paper"],
          padding: "72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: "0.18em", textTransform: "uppercase", color: palette["coastal-mist"] }}>
          Frontend Platform · Design Systems · AI-Native DX
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1 }}>Kenichi Shinagawa</div>
          <div style={{ maxWidth: "920px", fontSize: 34, lineHeight: 1.25, color: palette.stone }}>
            Building intelligent platforms for better software.
          </div>
        </div>
        <div style={{ fontSize: 22, color: palette.stone }}>Tokyo → Vancouver, BC</div>
      </div>
    ),
    size,
  );
}
