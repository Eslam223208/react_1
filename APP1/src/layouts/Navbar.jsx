import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar-custom">
      <nav className="container d-flex justify-content-between align-items-center py-3">

        <Link to="/" className="logo-link">
          START FRAMEWORK
        </Link>

        <div className="d-flex gap-3">
          <NavLink to="/about" className="nav-link custom-link">
            ABOUT
          </NavLink>
          <NavLink to="/portfolio" className="nav-link custom-link">
            PORTFOLIO
          </NavLink>
          <NavLink to="/contact" className="nav-link custom-link">
            CONTACT
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;