import { ImageResponse } from "next/og";

export const alt = "HEMS Chalkidiki — a proposed non-profit air medical service";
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
          background: "#06263f",
          color: "white",
          padding: "64px 72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "10px",
              background: "white",
              color: "#06263f",
              fontSize: "30px",
              fontWeight: 700,
            }}
          >
            H+
          </div>
          <div style={{ display: "flex", fontSize: "28px", fontWeight: 600 }}>
            HEMS Chalkidiki
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              color: "#9fc8e9",
              fontSize: "18px",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            Proposed non-profit air medical service
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "980px",
              fontFamily: "Georgia, serif",
              fontSize: "66px",
              lineHeight: 1.08,
              letterSpacing: "-2px",
            }}
          >
            Emergency care should not depend on the road.
          </div>
          <div style={{ display: "flex", color: "#d4e6f4", fontSize: "25px" }}>
            Chalkidiki, Greece · Public budget · Verifiable crypto treasury
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #24506f",
            paddingTop: "24px",
            color: "#9fc8e9",
            fontSize: "18px",
          }}
        >
          <span>ETH + USDC on Base</span>
          <span>hems-chalkidiki.org</span>
        </div>
      </div>
    ),
    size,
  );
}
