import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <div className="brand">JWT App</div>

      <nav>
        <ul className="nav-links">
          <li>
            <Link to="/">Inicio</Link>
          </li>

          {!user ? (
            <li>
              <Link to="/login">Login</Link>
            </li>
          ) : (
            <>
              <li>
                <Link to="/user">Usuario</Link>
              </li>
              <li>
                <button type="button" className="link-button" onClick={onLogout}>
                  Cerrar sesión
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
