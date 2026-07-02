import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Prerendered to a static PNG at build time (works with output: export).
// Note: satori requires an explicit `display: flex` on every div with >1 child.
export default function OpengraphImage() {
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
          background:
            "linear-gradient(135deg, #060608 0%, #0c0c14 55%, #12121c 100%)",
          color: "#f4f4f6",
          fontFamily: "sans-serif",
        }}
      >
        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #5b5bd6, #06b6d4)",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 1,
              color: "#ffffff",
            }}
          >
            WS
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>
            {siteConfig.brand}
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 920,
            }}
          >
            Websites &amp; platforms that grow your brand.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 34,
              color: "#a1a1ad",
            }}
          >
            {siteConfig.name} · {siteConfig.role}
          </div>
        </div>

        {/* Footer tags */}
        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#8b5cf6" }}>
          <div style={{ display: "flex" }}>E-commerce</div>
          <div style={{ display: "flex", color: "#71717f" }}>·</div>
          <div style={{ display: "flex" }}>Booking Systems</div>
          <div style={{ display: "flex", color: "#71717f" }}>·</div>
          <div style={{ display: "flex" }}>Web Platforms</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
