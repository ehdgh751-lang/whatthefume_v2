import React from "react";

/**
 * WHAT THE FUME — Eyebrow / Overline
 * Mono, widest tracking, uppercase. The quiet label above a headline.
 */
export function Eyebrow({ as: Tag = "p", className = "", children, ...props }) {
  return (
    <Tag className={`wtf-overline ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}

export default Eyebrow;
