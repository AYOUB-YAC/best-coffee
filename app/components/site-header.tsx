"use client";

import { useState } from "react";
import { Icon } from "./coffee-icon";

const links = [
  { label: "Accueil", href: "#home" },
  { label: "La carte", href: "#menu" },
  { label: "Pourquoi nous ?", href: "#why-us" },
  { label: "Avis", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="home">
      <div className="header-inner">
        <a
          aria-label="Accueil Best Coffee"
          className="brand"
          href="#home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">
            <Icon name="coffee" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Best Coffee</span>
            <span className="brand-caption">Un café, un peu de douceur</span>
          </span>
        </a>

        <nav aria-label="Navigation principale" className="desktop-nav">
          {links.map((link) => (
            <a className="nav-link" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="button button--small header-cta" href="#menu">
          Voir le menu <Icon name="arrow" />
        </a>

        <button
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </div>

      <nav
        aria-label="Navigation mobile"
        aria-hidden={!menuOpen}
        className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`}
        inert={!menuOpen}
        id="mobile-navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape") setMenuOpen(false);
        }}
      >
        {links.map((link) => (
          <a
            href={link.href}
            key={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
            <Icon name="arrow" />
          </a>
        ))}
        <a
          className="mobile-nav-cta"
          href="#menu"
          onClick={() => setMenuOpen(false)}
        >
          Voir le menu
        </a>
      </nav>
    </header>
  );
}
