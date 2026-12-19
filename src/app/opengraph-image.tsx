import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";
export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          backgroundColor: "#050506",
          backgroundImage: "radial-gradient(circle at 80% 10%, #4d6b00 0%, transparent 45%), radial-gradient(circle at 0% 80%, #3b1f7a 0%, transparent 45%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#e4ff8a", letterSpacing: 6 }}>PORTFOLIO</div>
        <div style={{ fontSize: 92, fontWeight: 800, marginTop: 16 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#dfe3d4", marginTop: 12 }}>{profile.title}</div>
        <div style={{ display: "flex", gap: 16, marginTop: 48 }}>
          {["UiPath", "Power Automate", "Python", "LLMs · RAG", "Node.js"].map((t) => (
            <div key={t} style={{ fontSize: 26, padding: "10px 22px", borderRadius: 999, border: "2px solid #c8ff2e", color: "#f7ffe6" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
