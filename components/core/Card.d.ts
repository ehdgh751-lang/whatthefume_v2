import { ReactNode, ElementType, HTMLAttributes } from "react";

/**
 * WHAT THE FUME — Card.
 * Raised surface with a hairline border and small radius. Soft, low shadow.
 */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Lift + shadow on hover. */
  hover?: boolean;
  /** Render as a different element. */
  as?: ElementType;
  children?: ReactNode;
}

export declare function Card(props: CardProps): JSX.Element;
export default Card;
