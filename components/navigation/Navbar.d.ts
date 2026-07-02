import { ReactNode, HTMLAttributes } from "react";

/**
 * WHAT THE FUME — Navbar.
 * Lowercase wordmark on the left, mono-caps links, optional CTA on the right.
 */
export interface NavLink {
  label: string;
  href?: string;
}

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  /** Wordmark text (rendered lowercase). */
  brand?: string;
  /** Nav links. */
  links?: NavLink[];
  /** Optional right-side node (e.g. a Button). */
  cta?: ReactNode;
}

export declare function Navbar(props: NavbarProps): JSX.Element;
export default Navbar;
