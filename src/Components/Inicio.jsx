import { useEffect, useRef } from "react";

export default function Inicio() {
  const scRef = useRef(null);

  useEffect(() => {
    const el = scRef.current;
    const original = "STACK";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";
    let interval = null;

    function scramble() {
      clearInterval(interval);
      let iteration = 0;
      interval = setInterval(() => {
        el.textContent = original.split("").map((l, i) => {
          if (i < iteration) return original[i];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("");
        if (iteration >= original.length) {
          clearInterval(interval);
          el.textContent = original;
        }
        iteration += 0.4;
      }, 40);
    }

    scramble();
    const loop = setInterval(scramble, 5000);
    return () => { clearInterval(interval); clearInterval(loop); };
  }, []);

  return (
    <div style={{ position: "relative", background: "#060608", minHeight: "520px", overflow: "hidden", fontFamily: "'DM Sans', sans-serif", padding: "2.5rem" }}>

      {/* Anillos orbitales */}
      {[
        { size: 500, top: -120, right: -150, duration: 40, color: "rgba(255,255,255,0.035)", dotColor: "#c8a96e", dotGlow: "rgba(200,169,110,0.8)" },
        { size: 340, top: -40,  right: -60,  duration: 28, color: "rgba(200,169,110,0.06)", dotColor: "rgba(255,255,255,0.6)", dotGlow: "rgba(255,255,255,0.4)" },
        { size: 200, top: 30,   right: 30,   duration: 18, color: "rgba(255,255,255,0.035)" },
        { size: 650, bottom: -250, left: -200, duration: 55, color: "rgba(255,255,255,0.035)", reverse: true },
      ].map((r, i) => (
        <div key={i} style={{
          position: "absolute", borderRadius: "50%", border: `1px solid ${r.color}`,
          width: r.size, height: r.size,
          top: r.top, right: r.right, bottom: r.bottom, left: r.left,
          animation: `spin ${r.duration}s linear infinite ${r.reverse ? "reverse" : ""}`,
          pointerEvents: "none",
        }}>
          {r.dotColor && (
            <div style={{
              position: "absolute", top: -2, left: "50%", marginLeft: -2,
              width: 4, height: 4, borderRadius: "50%",
              background: r.dotColor, boxShadow: `0 0 8px ${r.dotGlow}`,
            }} />
          )}
        </div>
      ))}

      {/* SVG diagonal */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} viewBox="0 0 800 520" preserveAspectRatio="none">
        <line x1="0" y1="520" x2="800" y2="0" stroke="rgba(255,255,255,0.015)" strokeWidth="1" />
        <line x1="0" y1="420" x2="600" y2="0" stroke="rgba(200,169,110,0.03)" strokeWidth="1" />
      </svg>

      {/* FS fantasma */}
      <div style={{ position: "absolute", fontFamily: "'Bebas Neue', sans-serif", fontSize: "14rem", color: "rgba(255,255,255,0.012)", bottom: -30, right: -20, lineHeight: 1, pointerEvents: "none", userSelect: "none", zIndex: 1 }}>FS</div>

      {/* Contenido */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", minHeight: "460px", justifyContent: "space-between" }}>

        {/* Top */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", border: "1px solid rgba(200,169,110,0.25)", borderRadius: 999 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#c8a96e", animation: "pulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#c8a96e" }}>Available for work</span>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ fontSize: 10, color: "#333", letterSpacing: "0.1em", textTransform: "uppercase" }}>Base</p>
            <strong style={{ fontSize: 11, color: "#555", display: "block", marginTop: 2 }}>Lima, Perú</strong>
          </div>
        </div>

        {/* Headline */}
        <div style={{ marginTop: "auto", paddingTop: "1.5rem" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.2em", color: "#444", textTransform: "uppercase", marginBottom: "0.8rem" }}>{"{ hello, owen }"}</p>
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(5rem,11vw,8.5rem)", lineHeight: 0.88, color: "#f0ede6" }}>FULL</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontStyle: "italic", fontSize: "clamp(1rem,2.5vw,1.6rem)", color: "#444", alignSelf: "flex-end", marginBottom: "0.3rem" }}>front & back</span>
            </div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(5rem,11vw,8.5rem)", lineHeight: 0.88, color: "#f0ede6" }}>
              <span ref={scRef}>STACK</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 0, marginTop: -4 }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(5rem,11vw,8.5rem)", lineHeight: 0.88, color: "#222", transition: "color 0.3s" }}
                onMouseOver={e => e.currentTarget.style.color = "#f0ede6"}
                onMouseOut={e => e.currentTarget.style.color = "#222"}>DEV</span>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(5rem,11vw,8.5rem)", lineHeight: 0.88, color: "#c8a96e" }}>ELOPER</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #111" }}>
          <p style={{ maxWidth: 280, fontSize: 13, color: "#555", lineHeight: 1.7 }}>
            Building interfaces that <em style={{ color: "#888", fontStyle: "normal" }}>breathe</em> — from pixel-perfect UI to robust server architecture.
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
              {["React", "Node.js", "TypeScript", "UI/UX"].map(t => (
                <span key={t} style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#2e2e2e", padding: "4px 10px", border: "1px solid #1a1a1a", borderRadius: 999 }}>{t}</span>
              ))}
            </div>
            <button style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "11px 26px", border: "1px solid #2a2a2a", borderRadius: 999, color: "#d4cfc6", fontSize: 13, background: "transparent", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.3s" }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.color = "#c8a96e"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#d4cfc6"; }}>
              Let's discuss <span>↗</span>
            </button>
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.4; transform:scale(0.7); } }
      `}</style>
    </div>
  );
}