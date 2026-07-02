import React from "react";

/**
 * WHAT THE FUME — ScentNote & ScentPyramid
 * A row in the olfactory pyramid: tier (TOP/HEART/BASE) + note name.
 */
export function ScentNote({ tier, name, className = "", ...props }) {
  return (
    <div className={`wtf-note ${className}`.trim()} {...props}>
      <span className="wtf-note__tier">{tier}</span>
      <span className="wtf-note__name">{name}</span>
    </div>
  );
}

/** Convenience wrapper around an array of { tier, name } notes. */
export function ScentPyramid({ notes = [], className = "" }) {
  return (
    <div className={className} style={{ width: "100%" }}>
      {notes.map((n, i) => (
        <ScentNote key={i} tier={n.tier} name={n.name} />
      ))}
    </div>
  );
}

export default ScentNote;
