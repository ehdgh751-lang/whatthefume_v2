import { InputHTMLAttributes } from "react";

/**
 * WHAT THE FUME — Input.
 * Text field with an optional mono uppercase label and hint. Wine focus ring.
 */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Mono uppercase label rendered above the field. */
  label?: string;
  /** Helper / error text under the field. */
  hint?: string;
  /** Error state (red border, colored hint). */
  invalid?: boolean;
}

export declare function Input(props: InputProps): JSX.Element;
export default Input;
