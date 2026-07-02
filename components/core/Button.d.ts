import { ReactNode, ElementType, ButtonHTMLAttributes } from "react";

/**
 * WHAT THE FUME — Button.
 * Pill-shaped, mono-tracked action. The `wine` variant is the signature CTA.
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `wine` is the signature oxblood CTA. */
  variant?: "primary" | "wine" | "outline" | "ghost";
  /** Height & padding scale. */
  size?: "sm" | "md" | "lg";
  /** Render as a different element (e.g. "a"). */
  as?: ElementType;
  /** Full-width block button. */
  block?: boolean;
  children?: ReactNode;
}

export declare function Button(props: ButtonProps): JSX.Element;
export default Button;
