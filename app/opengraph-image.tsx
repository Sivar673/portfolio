import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/content";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          padding: "72px 80px",
          color: "#fafafa",
          fontFamily: "system-ui, sans-serif",
          borderTop: "8px solid #4B9CD3",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "22px",
            color: "#4B9CD3",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <span>UNC Chapel Hill &apos;28</span>
          <span style={{ color: "#52525b" }}>•</span>
          <span>Applied AI @ SAS</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#a1a1aa",
              lineHeight: 1.35,
              maxWidth: "920px",
            }}
          >
            {siteConfig.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272a",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#71717a",
          }}
        >
          <span>AI Agents • LLM Security • Backend &amp; Robotics</span>
          <span style={{ color: "#e4e4e7" }}>{siteConfig.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
