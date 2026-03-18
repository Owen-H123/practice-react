import { useState } from "react";

const TECHS = [
  { name: "React",       icon: "⚛",  type: "frontend", cat: "Frontend" },
  { name: "TypeScript",  icon: "TS", type: "frontend", cat: "Frontend" },
  { name: "Node.js",     icon: "⬡",  type: "backend",  cat: "Backend"  },
  { name: "NestJS",      icon: "🐱", type: "backend",  cat: "Backend"  },
  { name: "Java Spring", icon: "☕", type: "backend",  cat: "Backend"  },
  { name: "C#",          icon: "♯",  type: "backend",  cat: "Backend"  },
  { name: "Python",      icon: "🐍", type: "backend",  cat: "Backend"  },
  { name: "Odoo",        icon: "⚙",  type: "backend",  cat: "Backend"  },
  { name: "MySQL",       icon: "🗄", type: "database", cat: "Database" },
  { name: "PostgreSQL",  icon: "🐘", type: "database", cat: "Database" },
  { name: "MongoDB",     icon: "🍃", type: "database", cat: "Database" },
];

const FILTERS = [
  { key: "all",      label: "Todos"    },
  { key: "frontend", label: "Frontend" },
  { key: "backend",  label: "Backend"  },
  { key: "database", label: "Database" },
];

const EXPERIENCE = [
  { name: "Hannahlab",    role: "Programador Full Stack" },
  { name: "Soporte TI N1", role: null },
];

export default function Information() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? TECHS : TECHS.filter(t => t.type === active);

  return (
    <div style={{ background: "#060608", padding: "5rem 3rem", fontFamily: "'DM Sans', sans-serif", color: "#f0ede6" }}>

      {/* Top: Bio + Experiencia */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", marginBottom: "6rem", alignItems: "start" }}>

        {/* Bio */}
        <div>
          <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#333", marginBottom: "2rem", display: "block" }}>/ sobre mí</span>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "4rem", lineHeight: 0.92, color: "#f0ede6", marginBottom: "2rem" }}>
            FULL<br />STACK<br />DEV.
          </h2>
          <p style={{ fontSize: 13, color: "#444", lineHeight: 1.9, maxWidth: 320, marginBottom: "2.5rem" }}>
            Construyo productos digitales desde el diseño hasta el servidor.
          </p>
          <button style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 22px", border: "1px solid #1e1e1e", borderRadius: 999, color: "#444", fontSize: 11, letterSpacing: "0.08em", background: "transparent", cursor: "pointer", transition: "all 0.3s", fontFamily: "'DM Sans', sans-serif" }}
            onMouseOver={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.color = "#c8a96e"; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = "#1e1e1e"; e.currentTarget.style.color = "#444"; }}>
            Leer más ↗
          </button>
        </div>

        {/* Experiencia */}
        <div>
          <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#333", marginBottom: "2rem", display: "block" }}>/ experiencia</span>
          {EXPERIENCE.map((exp, i) => (
            <div key={i} style={{ padding: "20px 0", borderTop: "1px solid #0f0f0f", borderBottom: i === EXPERIENCE.length - 1 ? "1px solid #0f0f0f" : "none", cursor: "pointer" }}
              onMouseOver={e => { e.currentTarget.querySelector(".ename").style.color = "#c8a96e"; e.currentTarget.querySelector(".earrow").style.color = "#c8a96e"; }}
              onMouseOut={e => { e.currentTarget.querySelector(".ename").style.color = "#333"; e.currentTarget.querySelector(".earrow").style.color = "#1e1e1e"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="ename" style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "#333", transition: "color 0.25s" }}>{exp.name}</span>
                <span className="earrow" style={{ fontSize: 13, color: "#1e1e1e", transition: "all 0.25s" }}>↗</span>
              </div>
              {exp.role && <p style={{ fontSize: 11, color: "#272727", marginTop: 5, fontStyle: "italic" }}>{exp.role}</p>}
            </div>
          ))}
        </div>

      </div>

      {/* Divider */}
      <hr style={{ border: "none", borderTop: "1px solid #0f0f0f", marginBottom: "5rem" }} />

      {/* Stack */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "3rem" }}>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "4rem", lineHeight: 0.92, color: "#f0ede6" }}>STACK.</h2>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1rem", color: "#1e1e1e", letterSpacing: "0.1em" }}>{filtered.length}</span>
      </div>

      {/* Filtros */}
      <div style={{ display: "flex", gap: 6, marginBottom: "3rem" }}>
        {FILTERS.map(f => (
          <button key={f.key} onClick={() => setActive(f.key)}
            style={{ padding: "5px 16px", border: `1px solid ${active === f.key ? "#333" : "#111"}`, borderRadius: 999, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: active === f.key ? "#888" : "#2a2a2a", background: "transparent", cursor: "pointer", transition: "all 0.25s", fontFamily: "'DM Sans', sans-serif" }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Tech grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "1px", border: "1px solid #0f0f0f" }}>
        {filtered.map((t, i) => (
          <div key={t.name} style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10, background: "#060608", transition: "background 0.3s", animation: `fadeIn 0.4s ${i * 0.03}s ease both` }}
            onMouseOver={e => e.currentTarget.style.background = "#0a0a0c"}
            onMouseOut={e => e.currentTarget.style.background = "#060608"}>
            <div style={{ fontSize: 18, lineHeight: 1 }}>{t.icon}</div>
            <div style={{ fontSize: 11, color: "#333", letterSpacing: "0.05em" }}>{t.name}</div>
            <div style={{ fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase", color: "#1a1a1a" }}>{t.cat}</div>
          </div>
        ))}
      </div>

      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
}