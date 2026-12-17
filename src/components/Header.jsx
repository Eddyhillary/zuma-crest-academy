import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="landing-header">
      <div className="landing-brand">
        <div>
          <img
            src="/Zuma-logo.png"
            alt="Zuma Crest Academy Logo"
            className="school-logo"
          />
        </div>

        <div>
          <h2>Zuma Crest Academy</h2>
          <p>
            Plot 42, Aguiyi Ironsi Street, Maitama, Abuja, FCT, Nigeria
          </p>
        </div>
      </div>

      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <a href="mailto:registrar@zumacrest.edu.ng" className="mail-button">
        Send a Mail
      </a>
    </header>
  );
}

export default Header;