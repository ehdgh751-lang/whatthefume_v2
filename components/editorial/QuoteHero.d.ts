import { HTMLAttributes } from "react";

/**
 * WHAT THE FUME — QuoteHero.
 * The detail-page hero: an oversized serif quotation mark above a centered
 * scene name, optional copy, and optional image.
 */
export interface QuoteHeroProps extends HTMLAttributes<HTMLElement> {
  /** Centered scene name (rendered in quotes, mono caps). */
  scene?: string;
  /** Supporting copy under the scene name. */
  copy?: string;
  /** Optional focal image below the copy. */
  image?: string;
  /** Ground color. `wine` uses white type + a white quote mark. */
  tone?: "paper" | "wine";
}

export declare function QuoteHero(props: QuoteHeroProps): JSX.Element;
export default QuoteHero;
