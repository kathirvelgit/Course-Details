import { Link } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <nav className={`navbar ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>All</Link>

        <Link to="/fullstackdev" onClick={() => setMenuOpen(false)}>
          Full Stack Development
        </Link>

        <Link to="/datascience" onClick={() => setMenuOpen(false)}>
          Data Science
        </Link>

        <Link to="/cybersecurity" onClick={() => setMenuOpen(false)}>
          Cyber Security
        </Link>

        <Link to="/ai" onClick={() => setMenuOpen(false)}>
          AI
        </Link>
      </nav>
    </>
  );
};

export default NavBar;