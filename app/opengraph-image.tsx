import { ImageResponse } from "next/og";

export const alt = "Muhammad Zaky Mubarok — Web Developer & Informatics Student at Telkom University Purwokerto";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#101113",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(255,159,90,0.35), transparent 42%), radial-gradient(circle at 0% 110%, rgba(125,211,184,0.22), transparent 45%)",
          color: "#f4f1ea",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              background: "#ff9f5a",
              color: "#17140f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            ZM
          </div>
          <div style={{ fontSize: 24, color: "#a8a39a", letterSpacing: 4, textTransform: "uppercase" }}>
            Portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>
            Muhammad Zaky Mubarok
          </div>
          <div style={{ marginTop: 28, fontSize: 38, color: "#ffb27a", fontWeight: 600 }}>
            Web Developer · Informatics Student
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26, color: "#a8a39a" }}>
          <div>Telkom University Purwokerto</div>
          <div style={{ display: "flex", gap: 14 }}>
            {["Next.js", "TypeScript", "Supabase"].map((tech) => (
              <div
                key={tech}
                style={{
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: 999,
                  padding: "8px 20px",
                  fontSize: 22,
                  color: "#d8d3ca",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
