const PROJECTS = [
  { num: "01", name: "E-COMMERCE\nPLATFORM",  desc: "Tienda en línea con panel de administración, pagos integrados y gestión de inventario.", tags: ["React", "Node.js", "PostgreSQL"] },
  { num: "02", name: "REST API\nGATEWAY",      desc: "API modular con autenticación JWT, rate limiting y documentación automática con Swagger.", tags: ["NestJS", "TypeScript", "MongoDB"] },
  { num: "03", name: "DASHBOARD\nERP",         desc: "Sistema de gestión empresarial con módulos de ventas, compras y reportes en tiempo real.", tags: ["Odoo", "Python", "PostgreSQL"] },
  { num: "04", name: "MICROSERVICES\nBACKEND", desc: "Arquitectura de microservicios con mensajería asíncrona y orquestación de contenedores.", tags: ["Java Spring", "C#", "MySQL"] },
];

const LINKS = [
  { name: "GitHub",   handle: "@Owen-H123",          href: "https://github.com/Owen-H123" },
  { name: "LinkedIn", handle: "Owen Pinedo Oregon",  href: "https://linkedin.com/in/owen-pinedo-oregon" },
  { name: "Email",    handle: "hugokuro0@gmail.com", href: "mailto:hugokuro0@gmail.com" },
];

export default function Footer() {
  return (
    <div style={{ background: "#060608", fontFamily: "'DM Sans', sans-serif", color: "#f0ede6" }}>

      {/* ── PROJECTS ── */}
      <div style={{ padding: "5rem 3rem 4rem" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", borderBottom: "1px solid #0f0f0f", paddingBottom: "2rem" }}>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "4rem", lineHeight: 0.92, color: "#f0ede6" }}>
            FEATURED<br />WORK.
          </h2>
          <div style={{ textAlign: "right" }}>
            <span style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#333", display: "block", marginBottom: 8 }}>
              / proyectos seleccionados
            </span>
            <button
              style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 18px", border: "1px solid #1e1e1e", borderRadius: 999, color: "#444", fontSize: 11, background: "transparent", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.3s" }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.color = "#c8a96e"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "#1e1e1e"; e.currentTarget.style.color = "#444"; }}>
              Ver todos ↗
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "#0f0f0f" }}>
          {PROJECTS.map((p, i) => (
            <div key={i}
              style={{ background: "#060608", padding: "2.5rem", display: "flex", flexDirection: "column", gap: "1.5rem", cursor: "pointer", transition: "background 0.3s" }}
              onMouseOver={e => { e.currentTarget.style.background = "#09090b"; e.currentTarget.querySelector(".pname").style.color = "#f0ede6"; e.currentTarget.querySelector(".parr").style.color = "#c8a96e"; }}
              onMouseOut={e => { e.currentTarget.style.background = "#060608"; e.currentTarget.querySelector(".pname").style.color = "#2a2a2a"; e.currentTarget.querySelector(".parr").style.color = "#1e1e1e"; }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.85rem", color: "#1a1a1a", letterSpacing: "0.1em" }}>{p.num}</span>
                <span className="parr" style={{ fontSize: 16, color: "#1e1e1e", transition: "all 0.3s" }}>↗</span>
              </div>
              <h3 className="pname" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.2rem", lineHeight: 0.95, color: "#2a2a2a", transition: "color 0.3s", whiteSpace: "pre-line" }}>
                {p.name}
              </h3>
              <p style={{ fontSize: 12, color: "#2e2e2e", lineHeight: 1.8, maxWidth: 280 }}>{p.desc}</p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: "auto" }}>
                {p.tags.map(t => (
                  <span key={t} style={{ fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "#1e1e1e", padding: "4px 10px", border: "1px solid #111", borderRadius: 999 }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FOOTER FINAL ── */}
      <div style={{ padding: "5rem 3rem 3rem", borderTop: "1px solid #0f0f0f" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", marginBottom: "5rem", alignItems: "start" }}>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "5rem", lineHeight: 0.88, color: "#f0ede6" }}>
            WORK<br />WITH<br /><span style={{ color: "#c8a96e" }}>ME.</span>
          </h2>
          <div>
            <p style={{ fontSize: 13, color: "#444", lineHeight: 1.9, marginBottom: "2rem", maxWidth: 300 }}>
              ¿Tienes un proyecto en mente? Hablemos y construyamos algo juntos.
            </p>
            <a href="mailto:hugokuro0@gmail.com"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 28px", border: "1px solid #1e1e1e", borderRadius: 999, color: "#d4cfc6", fontSize: 12, background: "transparent", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.3s", textDecoration: "none", letterSpacing: "0.06em" }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.color = "#c8a96e"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "#1e1e1e"; e.currentTarget.style.color = "#d4cfc6"; }}>
              Let's discuss ↗
            </a>

            <div style={{ marginTop: "2.5rem" }}>
              {LINKS.map((l, i) => (
                <a key={i}
                  href={l.href}
                  target={l.href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noreferrer"
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderTop: i === 0 ? "1px solid #0f0f0f" : "none", borderBottom: "1px solid #0f0f0f", textDecoration: "none" }}
                  onMouseOver={e => { e.currentTarget.querySelector(".ln").style.color = "#c8a96e"; e.currentTarget.querySelector(".lh").style.color = "#444"; e.currentTarget.querySelector(".la").style.color = "#c8a96e"; }}
                  onMouseOut={e => { e.currentTarget.querySelector(".ln").style.color = "#2e2e2e"; e.currentTarget.querySelector(".lh").style.color = "#1a1a1a"; e.currentTarget.querySelector(".la").style.color = "#1a1a1a"; }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    <span className="ln" style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#2e2e2e", transition: "color 0.25s" }}>{l.name}</span>
                    <span className="lh" style={{ fontSize: 10, color: "#1a1a1a", transition: "color 0.25s" }}>{l.handle}</span>
                  </div>
                  <span className="la" style={{ fontSize: 13, color: "#1a1a1a", transition: "all 0.25s" }}>↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "2.5rem", borderTop: "1px solid #0f0f0f" }}>
          <span style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1e1e1e" }}>
            © 2026 Owen Pinedo — Todos los derechos reservados
          </span>
          <span style={{ fontSize: 10, color: "#1a1a1a", letterSpacing: "0.06em" }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#c8a96e", marginRight: 6, animation: "pulse 2s ease-in-out infinite", verticalAlign: "middle" }} />
            Disponible para proyectos
          </span>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  );
}