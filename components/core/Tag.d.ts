import { ReactNode, HTMLAttributes } from "react";

/**
 * WHAT THE FUME — Tag / Badge.
 * Mono, uppercase, letter-spaced "situational label". Optionally bracketed
 * or prefixed with a status dot.
 */
export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Color treatment. */
  tone?: "default" | "solid" | "wine";
  /** Wrap the label in [ brackets ]. */
  bracket?: boolean;
  /** Leading status dot: a semantic color or `true` for currentColor. */
  dot?: "success" | "warning" | "danger" | true;
  children?: ReactNode;
}

export declare function Tag(props: TagProps): JSX.Element;
export default Tag;
