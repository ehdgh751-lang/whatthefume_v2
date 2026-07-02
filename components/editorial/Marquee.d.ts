import { HTMLAttributes } from "react";

/**
 * WHAT THE FUME — Marquee.
 * A slow drifting band of mono-caps phrases — the "FEEL IT? FUME IT." motif.
 * Items are duplicated internally for a seamless loop.
 */
export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  /** Phrases to scroll. Defaults to ["FEEL IT?", "FUME IT."]. */
  items?: string[];
}

export declare function Marquee(props: MarqueeProps): JSX.Element;
export default Marquee;
