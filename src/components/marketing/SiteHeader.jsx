import { useState } from "react";
import { Link } from "react-router-dom";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Our process", href: "/#process" }
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="ab-header">
      <div className="ab-header__inner">
        <Link
          className="ab-wordmark"
          to="/"
          aria-label="ApexBuild Construction home"
          onClick={closeMenu}
        >
          <span className="ab-wordmark__name">APEXBUILD</span>
          <span className="ab-wordmark__descriptor">CONSTRUCTION</span>
        </Link>

        <button
          className="ab-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className="ab-menu-toggle__lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <nav
          className={`ab-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <Link
              className="ab-navigation__link"
              key={item.href}
              to={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="ab-navigation__contact"
            to="/#contact"
            onClick={closeMenu}
          >
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
