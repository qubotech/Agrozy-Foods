import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        {/* ✅ Both logo and name link to home */}
        <Link to="/" className="logo-link">
          <img src={logo} alt="Agrozy Logo" className="logo" />
          <h1 className="company-name">AGROZY FOODS</h1>
        </Link>
      </div>

      <nav className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Navbar;
