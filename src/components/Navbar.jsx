import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="nav-left">
        {/* ✅ Both logo and name link to home */}
        <Link to="/" className="logo-link">
          <img src={logo} alt="Agrozy Logo" className="logo" />
          <h1 className="company-name">AGROZY FOODS</h1>
        </Link>
      </div>

      {/* Toggle button for small screens */}
      <button
        className={`nav-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        <span className="hamburger" aria-hidden="true"></span>
      </button>

      <nav className={`nav-right ${open ? "open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </nav>
    </header>
  );
}

export default Navbar;
