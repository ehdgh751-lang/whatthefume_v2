import React from "react";
import { Eyebrow } from "../core/Eyebrow";

/**
 * WHAT THE FUME — StoryBlock
 * Editorial quote moment. The brand speaks in short, precise lines.
 */
export function StoryBlock({ eyebrow, quote, attribution, tone = "default", className = "", ...props }) {
  return (
    <figure className={className} style={{ display: "flex", flexDirection: "column", gap: "var(--wtf-space-5)" }} {...props}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <blockquote className={`wtf-quote${tone === "wine" ? " wtf-quote--wine" : ""}`} style={{ maxWidth: "none" }}>
        {quote}
      </blockquote>
      {attribution && (
        <figcaption className="wtf-overline">{attribution}</figcaption>
      )}
    </figure>
  );
}

export default StoryBlock;
