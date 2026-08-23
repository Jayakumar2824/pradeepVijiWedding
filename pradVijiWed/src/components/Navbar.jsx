import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={`navbar ${menuOpen ? "open" : ""}`}>      
      <button
        className="menuToggle"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>
{menuOpen && 
     ( <ul className={`navMenu ${menuOpen ? "open" : ""}`}>
        <li>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        </li>

        <li>
          <a href="#couple" onClick={() => setMenuOpen(false)}>Couple</a>
        </li>

        <li>
          <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
        </li>

        <li>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
        </li>

        <li>
          <a href="#location" onClick={() => setMenuOpen(false)}>Venue</a>
        </li>
      </ul>
     )
}
    </nav>
  );
}