export default function Information() {
  return (
    <>
      <div className="container mt-4">
        <div className="row">
          <div className="col-6 d-flex flex-column align-items-start">
            <div>
              <p style={{ color: "#aaa", fontSize: "0.75rem" }}>
                {"{<print/>, Owen}"}
              </p>
            </div>
            <button
              className="btn btn-outline-light btn-sm mt-auto w-auto"
              style={{
                background: "transparent",
                color: "white",
                border: "1px solid black",
                borderRadius: "20px",
                padding: "4px 10px",
                fontSize: "0.8rem",
                width: "auto",
              }}
            >
              Leer mas
            </button>
          </div>
          <div className="col-6">
            <div className="d-flex justify-content-between border-top py-3">
              <span>CODEWAVE SOLUTIONS</span>
              <span>Read More ↗</span>
            </div>
            <div className="d-flex justify-content-between border-top py-3">
              <span>PIXELCRAFT DEVELOPERS</span>
              <span>Read More ↗</span>
            </div>
            <div className="d-flex justify-content-between border-top py-3">
              <span>NEXTGEN CODERS</span>
              <span>Read More ↗</span>
            </div>
            <div className="d-flex justify-content-between border-top border-bottom py-3">
              <span>BYTELOGIC SYSTEMS</span>
              <span>Read More ↗</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
