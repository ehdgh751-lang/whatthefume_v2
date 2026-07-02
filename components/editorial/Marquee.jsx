import React from "react";

/**
 * WHAT THE FUME — Marquee
 * The drifting "FEEL IT? FUME IT." band. Repeats its items twice for a
 * seamless loop. Give it a wine/ink ground for the campaign look.
 */
export function Marquee({ items = ["FEEL IT?", "FUME IT."], className = "", ...props }) {
  const doubled = [...items, ...items];
  return (
    <div className={`wtf-marquee ${className}`.trim()} {...props}>
      <div className="wtf-marquee__track">
        {doubled.map((it, i) => (
          <span key={i}>{it}</span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
