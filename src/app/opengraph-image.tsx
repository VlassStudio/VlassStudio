import { ImageResponse } from "next/og"

export const runtime = "edge"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow orb */}
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(99,102,241,0.1) 0%, rgba(59,130,246,0.06) 50%, transparent 70%)",
            filter: "blur(60px)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -65%)",
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px 24px",
            borderRadius: 100,
            background: "#eff6ff",
            border: "1px solid #bfdbfe",
            marginBottom: 36,
          }}
        >
          <span
            style={{
              color: "#2563eb",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.12em",
            }}
          >
            CREATIVE DIGITAL STUDIO
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 90,
            fontWeight: 800,
            color: "#0a0a0a",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            marginBottom: 32,
          }}
        >
          Vlass Studio
        </div>

        {/* Service pills */}
        <div style={{ display: "flex", gap: 12 }}>
          {(
            [
              { label: "Brand & Graphic", bg: "#f5f3ff", border: "#ddd6fe", color: "#7c3aed" },
              { label: "3D Visual", bg: "#fff7ed", border: "#fed7aa", color: "#ea580c" },
              { label: "Website & UI", bg: "#eff6ff", border: "#bfdbfe", color: "#2563eb" },
              { label: "Motion", bg: "#ecfdf5", border: "#a7f3d0", color: "#059669" },
            ] as const
          ).map((s) => (
            <div
              key={s.label}
              style={{
                padding: "8px 18px",
                borderRadius: 100,
                background: s.bg,
                border: `1px solid ${s.border}`,
                color: s.color,
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {s.label}
            </div>
          ))}
        </div>

        {/* Bottom domain */}
        <div
          style={{
            position: "absolute",
            bottom: 48,
            color: "#a3a3a3",
            fontSize: 16,
            letterSpacing: "0.06em",
          }}
        >
          vlassstudio.com
        </div>
      </div>
    ),
    { ...size }
  )
}
