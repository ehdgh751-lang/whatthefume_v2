import React from "react";

/**
 * WHAT THE FUME — Tag / Badge
 * The brand's "situational label" voice: mono, uppercase, optionally bracketed.
 * tone: default · solid · wine
 */
export function Tag({ tone = "default", bracket = false, dot, className = "", children, ...props }) {
  const cls = [
    "wtf-tag",
    tone !== "default" && `wtf-tag--${tone}`,
    bracket && "wtf-tag--bracket",
    className,
  ].filter(Boolean).join(" ");
  return (
    <span className={cls} {...props}>
      {dot && <span className={`wtf-dot${dot !== true ? ` wtf-dot--${dot}` : ""}`} />}
      {children}
    </span>
  );
}

export default Tag;
