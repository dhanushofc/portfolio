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
          backgroundColor: "#0D1117",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          border: "2px solid #262C35",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "9999px",
              backgroundColor: "#7C9BFF",
            }}
          />
          <span
            style={{
              fontSize: "18px",
              color: "#8B949E",
              fontFamily: "monospace",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            TECHNICAL DOSSIER
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "64px",
              fontWeight: 600,
              color: "#E6EDF3",
              margin: 0,
              lineHeight: 1.05,
              letterSpacing: "-2px",
            }}
          >
            {profileData.name}
          </h1>
          <p
            style={{
              fontSize: "26px",
              fontWeight: 500,
              color: "#7C9BFF",
              margin: 0,
            }}
          >
            {profileData.roleLine}
          </p>
          <p
            style={{
              fontSize: "20px",
              color: "#8B949E",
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
            borderTop: "1px solid #262C35",
            paddingTop: "24px",
            fontFamily: "monospace",
            fontSize: "16px",
            color: "#8B949E",
          }}
        >
          <span>INCOIS · SKILLBANC · IFHE HYDERABAD (CGPA 8.56 / 10)</span>
          <span style={{ color: "#3FB950" }}>0.1196 °C RMSE</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
