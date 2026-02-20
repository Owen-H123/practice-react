export default function Header() {
  return (
    <nav className="navbar  navbar-dark bg-transparent fixed-top">
      <div
        className="container d-flex align-items-center"
        style={{ color: "white" }}
      >
        <a className="navbar-brand" href="#">
          Owen
        </a>

        <ul className="navbar-nav ms-auto d-flex flex-row gap-4">
          <li className="nav-item">
            <a className="nav-link" href="#">
              Inicio
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              Servicios
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              Contacto
            </a>
          </li>
        </ul>

        <button className="navbar-toggler ms-3" type="button">
          <span className="navbar-toggler-icon"></span>
        </button>
      </div>
    </nav>
  );
}
