"use client";

import { useState } from "react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav-bar" aria-label="Primary navigation">
          <a href="#top" className="nav-wordmark">
            DotStar
          </a>

          <div className="nav-links">
            <a href="#collections" className="nav-link">
              Collections
            </a>
            <a href="#custom-prints" className="nav-link">
              Custom prints
            </a>
            <a href="#fabrics" className="nav-link">
              Fabrics
            </a>
          </div>

          <div className="nav-actions">
            <a href="#quote" className="btn nav-cta">
              Request quote
            </a>
            <button
              type="button"
              className="nav-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </div>

      {menuOpen ? (
        <div id="mobile-nav-drawer" className="nav-drawer">
          <a
            href="#collections"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Collections
          </a>
          <a
            href="#custom-prints"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Custom prints
          </a>
          <a
            href="#fabrics"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Fabrics
          </a>
          <a
            href="#quote"
            className="btn"
            onClick={() => setMenuOpen(false)}
          >
            Request quote
          </a>
        </div>
      ) : null}
    </header>
  );
}
