import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Coral Swift Technologies";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "linear-gradient(135deg, #080B2E 0%, #14194A 65%, #1E245E 100%)",
          color: "#FFFFFF",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#F37336",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#F37336",
            }}
          />
          <span>Coral Swift Technologies</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            Connecting Global Opportunities with Delivery Excellence
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "rgba(255, 255, 255, 0.78)",
              maxWidth: "880px",
            }}
          >
            Enterprise IT &amp; Non-IT solutions coordinated across a vetted
            international delivery network.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "rgba(255, 255, 255, 0.65)",
          }}
        >
          <span>coralswift.com</span>
          <span>IT Engineering · Business Operations · Delivery</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
