import { ReactNode, HTMLAttributes } from "react";

/**
 * WHAT THE FUME — StoryBlock.
 * An editorial quote moment: mono eyebrow, large serif quote, mono attribution.
 */
export interface StoryBlockProps extends HTMLAttributes<HTMLElement> {
  /** Small mono-caps kicker. */
  eyebrow?: string;
  /** The serif quote line(s). */
  quote: ReactNode;
  /** Mono-caps attribution / source. */
  attribution?: string;
  /** `wine` colors the quote oxblood. */
  tone?: "default" | "wine";
}

export declare function StoryBlock(props: StoryBlockProps): JSX.Element;
export default StoryBlock;
