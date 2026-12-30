import { ImageResponse } from "next/og";

export const alt = "Md. Rishad Islam, Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "#07150f",
          color: "#e6f0e8",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -60,
            top: 70,
            width: 540,
            height: 540,
            borderRadius: 540,
            background: "#e5233b",
          }}
        />
        <div style={{ fontSize: 150, lineHeight: 0.95, letterSpacing: -7, display: "flex", flexDirection: "column" }}>
          <span>Rishad</span>
          <span>Islam</span>
        </div>
        <div style={{ fontSize: 36, marginTop: 32, color: "#96ae9f" }}>Full stack developer</div>
      </div>
    ),
    size
  );
}
