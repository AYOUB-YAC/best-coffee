"use client";

import { useState } from "react";
import { Icon } from "./coffee-icon";

const links = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Why us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="home">
      <div className="header-inner">
        <a
          aria-label="Best Coffee home"
          className="brand"
          href="#home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">
            <Icon name="coffee" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Best Coffee</span>
            <span className="brand-caption">A little cup of lovely</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map((link) => (
            <a className="nav-link" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="button button--small header-cta" href="#menu">
          Explore menu <Icon name="arrow" />
        </a>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`}
        id="mobile-navigation"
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
          Explore the menu
        </a>
      </nav>
    </header>
  );
}
