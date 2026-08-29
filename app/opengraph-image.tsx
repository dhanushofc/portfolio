import { ImageResponse } from "next/og";
import { profileData } from "@/data/profile";

export const runtime = "edge";
export const alt = `${profileData.name} - Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#1e1e2e",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          border: "4px solid #45475a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "9999px",
              backgroundColor: "#cba6f7",
            }}
          />
          <span
            style={{
              fontSize: "20px",
              color: "#cba6f7",
              fontFamily: "monospace",
              letterSpacing: "4px",
              textTransform: "uppercase",
            }}
          >
            SCENE 01 // SYSTEMS_DOSSIER
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "64px",
              fontWeight: 900,
              color: "#cdd6f4",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            {profileData.name}
          </h1>
          <p
            style={{
              fontSize: "28px",
              fontWeight: 600,
              color: "#89b4fa",
              margin: 0,
              letterSpacing: "1px",
            }}
          >
            {profileData.roleLine}
          </p>
          <p
            style={{
              fontSize: "20px",
              color: "#a6adc8",
              margin: 0,
              maxWidth: "900px",
            }}
          >
            {profileData.tagline}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "2px solid #313244",
            paddingTop: "24px",
            fontFamily: "monospace",
            fontSize: "16px",
            color: "#bac2de",
          }}
        >
          <span>INCOIS RESEARCH · SKILLBANC CONTRIBUTOR · IFHE</span>
          <span style={{ color: "#a6e3a1" }}>STATUS: AVAILABLE</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
