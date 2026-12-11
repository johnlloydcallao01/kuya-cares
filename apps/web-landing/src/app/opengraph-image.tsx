import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site-data";

export const alt =
  "Spa Central Massage home and hotel massage appointments in Metro Manila";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        backgroundColor: "#f7f5ef",
        color: "#19372e",
        display: "flex",
        height: "100%",
        justifyContent: "space-between",
        padding: "76px",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          backgroundColor: "#dce5dc",
          borderRadius: "50%",
          height: 330,
          position: "absolute",
          right: 80,
          top: 100,
          width: 330,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            color: "#24463b",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          {SITE_NAME}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Georgia, serif",
            fontSize: 64,
            lineHeight: 1.12,
            maxWidth: 760,
          }}
        >
          Home &amp; hotel massage
          <br />
          across Metro Manila
        </div>
        <div style={{ color: "#59675f", fontSize: 28 }}>
          Professional outcall appointments since 2011
        </div>
      </div>
      <div
        style={{
          alignItems: "center",
          border: "2px solid #b48b52",
          borderRadius: "50%",
          color: "#b48b52",
          display: "flex",
          fontSize: 46,
          height: 112,
          justifyContent: "center",
          width: 112,
        }}
      >
        SC
      </div>
    </div>,
    size,
  );
}
