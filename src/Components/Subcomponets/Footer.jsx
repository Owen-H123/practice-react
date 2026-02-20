import imagen4 from "../img/imagen4.jpg";

export default function Footer() {
  return (
    <div>
      <div className="container mt-5">
        <div className="row">
          <div className="col-8">
            <h1 style={{ fontSize: "4rem", fontWeight: "700" }}>
              FEATURED <br />
              WORK
            </h1>
          </div>
          <div className="col-4 d-flex flex-column justify-content-center align-items-start">
            <p className="mb-2" style={{ color: "white" }}>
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
        <div className="row justify-content-between mt-5">
          <div className="col-3 d-flex flex-column">
            <h2>Web Design </h2>
            <p>Responsive webs</p>
          </div>

          <div className="col-3 d-flex flex-column">
            <span>Etiqueta</span>
            <a href="#">Enlace</a>
          </div>
        </div>
      </div>
    </div>
  );
}
