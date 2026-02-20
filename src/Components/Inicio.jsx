import imagen2 from "./img/imagen2.jpg";
import laptop11 from "./img/laptop11.jpg";
import imagen3 from "./img/imagen3.jpg";
export default function Inicio() {
  return (
    <div className="container text-white py-4 px-5">
      <div className="row align-items-end mb-4">
        <div className="col-3">
          <img
            src={imagen2}
            style={{
              width: "100%",
              height: "140px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        </div>
        <div className="col-4">
          <img
            src={laptop11}
            style={{
              width: "100%",
              height: "220px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        </div>
        <div className="col-5">
          <img
            src={imagen3}
            style={{
              width: "100%",
              height: "300px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-8">
          <p style={{ color: "#aaa", fontSize: "0.75rem" }}>
            {"{HELLO, owen}"}
          </p>
          <h1 style={{ fontSize: "6rem", fontWeight: "700" }}>
            FRONT <em style={{ fontWeight: "400" }}>end</em>
            <br />
            DEVELOPER
          </h1>
        </div>
        <div className="col-4 d-flex flex-column justify-content-center align-items-start">
          <p className="mb-2" style={{ color: "#aaa" }}>
            As a front end developer using modern ideas...
          </p>
          <button
            style={{
              background: "transparent",
              color: "white",
              border: "1px solid white",
              borderRadius: "20px",
              padding: "10px 24px",
              marginTop: "10px",
            }}
          >
            Let's discuss ↗
          </button>
        </div>
      </div>
    </div>
  );
}
