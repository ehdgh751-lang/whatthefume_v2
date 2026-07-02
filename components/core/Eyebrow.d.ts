import { ReactNode, ElementType, HTMLAttributes } from "react";

/**
 * WHAT THE FUME — Eyebrow / Overline.
 * The quiet mono-caps label that sits above a serif headline.
 */
export interface EyebrowProps extends HTMLAttributes<HTMLElement> {
  /** Render as a different element (default "p"). */
  as?: ElementType;
  children?: ReactNode;
}

export declare function Eyebrow(props: EyebrowProps): JSX.Element;
export default Eyebrow;
