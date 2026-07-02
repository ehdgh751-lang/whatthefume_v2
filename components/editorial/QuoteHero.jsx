import React from "react";

/**
 * WHAT THE FUME — QuoteHero
 * Detail-page hero motif: an oversized serif quotation mark over a centered
 * scene name + optional copy/image. tone: paper · wine.
 */
const TONE_STYLE = {
  paper: { background: "var(--wtf-bg)", color: "var(--wtf-text)" },
  wine: { background: "var(--wtf-bg-wine)", color: "var(--wtf-text-on-wine)" },
};

export function QuoteHero({ scene, copy, image, tone = "paper", className = "", ...props }) {
  const markCream = tone === "wine";
  return (
    <section
      className={className}
      style={{ position: "relative", overflow: "hidden", ...(TONE_STYLE[tone] || TONE_STYLE.paper) }}
      {...props}
    >
      <div style={{ maxWidth: "var(--wtf-container)", margin: "0 auto", padding: "var(--wtf-space-24) var(--wtf-gutter)", textAlign: "center" }}>
        <span className={`wtf-quote-mark${markCream ? " wtf-quote-mark--cream" : ""}`} aria-hidden="true">{"\u201C"}</span>
        {scene && (
          <h1 style={{ fontFamily: "var(--wtf-font-mono)", fontSize: "var(--wtf-text-2xl)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "var(--wtf-tracking-wide)", color: "inherit" }}>
            {"\u201C"}{scene}{"\u201D"}
          </h1>
        )}
        {copy && (
          <p style={{ margin: "var(--wtf-space-6) auto 0", maxWidth: "var(--wtf-container-narrow)", fontSize: "var(--wtf-text-lg)", lineHeight: "var(--wtf-leading-relaxed)" }}>
            {copy}
          </p>
        )}
        {image && (
          <img src={image} alt={scene || ""} style={{ margin: "var(--wtf-space-10) auto 0", width: "100%", maxWidth: "var(--wtf-container-narrow)", objectFit: "cover" }} />
        )}
      </div>
    </section>
  );
}

export default QuoteHero;
