import React, { useState } from "react";

const links = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollToSection = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map((link) => <button key={link} className="nav-item" onClick={() => scrollToSection(link)}>{link}</button>)}
        </div>
      </nav>
    </header>
  );
}
