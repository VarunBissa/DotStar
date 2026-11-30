"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DotStarMark } from "@/components/DotStarMark";

const NAV_ITEMS = [
  { href: "/collections", label: "Collections" },
  { href: "/custom-prints", label: "Custom prints" },
  { href: "/fabrics", label: "Fabrics" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav-bar" aria-label="Primary navigation">
          <Link href="/" className="nav-wordmark">
            <DotStarMark size={20} className="brand-mark" />
            <span>DotStar</span>
          </Link>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="nav-actions">
            <Link href="/#quote" className="btn nav-cta">
              Request quote
            </Link>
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
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#quote"
            className="btn"
            onClick={() => setMenuOpen(false)}
          >
            Request quote
          </Link>
        </div>
      ) : null}
    </header>
  );
}
