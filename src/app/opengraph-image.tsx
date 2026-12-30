import { ImageResponse } from "next/og";

export const alt = "Forlok Academy. Build a real project in 30 days.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#74cdf8",
          color: "#0d1d42",
        }}
      >
        <div style={{ fontSize: 44 }}>Forlok Academy</div>
        <div style={{ fontSize: 88, lineHeight: 1.05, letterSpacing: -3 }}>
          Build a real project in 30 days.
        </div>
        <div style={{ fontSize: 32 }}>Python, C, C++, machine learning, generative AI, IoT and prompt engineering</div>
      </div>
    ),
    size,
  );
}
