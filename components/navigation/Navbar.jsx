import React from "react";

/**
 * WHAT THE FUME — Navbar
 * Lowercase wordmark + mono nav links. Minimal, editorial.
 */
export function Navbar({ brand = "whatthefume", links = [], cta, className = "", ...props }) {
  return (
    <nav className={`wtf-nav ${className}`.trim()} {...props}>
      <a href="#" className="wtf-nav__brand">{brand}</a>
      <ul className="wtf-nav__links">
        {links.map((l, i) => (
          <li key={i}>
            <a href={l.href || "#"} className="wtf-nav__link">{l.label}</a>
          </li>
        ))}
      </ul>
      {cta}
    </nav>
  );
}

export default Navbar;
