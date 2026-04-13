import { useState, useEffect } from "react";

const BG = "#0B1520";
const TX = "#E2E8F0";
const TX2 = "#8B9DB5";
const TX3 = "#4A6280";
const TEAL = "#6B9EB8";
const BD = "rgba(255,255,255,0.06)";

export default function App() {
  const [vis, setVis] = useState(false);
  useEffect(() => setTimeout(() => setVis(true), 200), []);
  const dm = { fontFamily: '"DM Sans",sans-serif' };

  return (
    <div style={{ background: BG, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, position: "relative", overflow: "hidden" }}>

      {/* Glow */}
      <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle,rgba(107,158,184,0.06) 0%,transparent 70%)", pointerEvents: "none" }} />

      <div style={{
        maxWidth: 480, width: "100%",
        opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)",
        transition: "all 1s cubic-bezier(0.16,1,0.3,1)",
      }}>

        {/* Wordmark */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 40 }}>
          <span style={{ ...dm, fontSize: 14, fontWeight: 500, letterSpacing: "0.12em", color: TEAL }}>VECTERAI</span>
          <span style={{ ...dm, fontSize: 10, fontWeight: 300, color: TX3, letterSpacing: "0.1em", textTransform: "uppercase" }}>Knowledge OS</span>
        </div>

        {/* Headline */}
        <div style={{ fontFamily: '"Instrument Serif",Georgia,serif', fontSize: 36, fontWeight: 400, lineHeight: 1.15, color: TX, marginBottom: 10 }}>
          Prototype
        </div>
        <div style={{ fontFamily: '"Instrument Serif",Georgia,serif', fontSize: 36, fontWeight: 400, lineHeight: 1.15, fontStyle: "italic", color: TEAL, marginBottom: 32 }}>
          preview.
        </div>

        {/* Bullets */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 44 }}>
          {[
            "Connect any document source — OneDrive, Drive, PDF— and query your entire knowledge base in plain language.",
            "Every answer is grounded in your data, cited to a source, and delivered through a role-based AI assistant.",
          ].map((b, i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: TEAL, opacity: 0.7, marginTop: 7, flexShrink: 0 }} />
              <span style={{ ...dm, fontSize: 14, fontWeight: 300, color: TX2, lineHeight: 1.7 }}>{b}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a href="https://vecterai-rag-prototype.vercel.app/login" style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "13px 28px", borderRadius: 8, background: TEAL,
          color: BG, ...dm, fontSize: 14, fontWeight: 500,
          textDecoration: "none", letterSpacing: "0.04em",
        }}>
          Try the prototype
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M4 12L12 4M12 4H6M12 4V10" stroke={BG} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        {/* Footer */}
        <div style={{ marginTop: 52, height: 1, background: BD, marginBottom: 20 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ ...dm, fontSize: 11, fontWeight: 300, color: TX3 }}>Pontresina, Switzerland</span>
          <span style={{ ...dm, fontSize: 11, fontWeight: 300, color: TX3 }}>2026</span>
        </div>

      </div>
    </div>
  );
}
