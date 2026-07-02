import { HTMLAttributes } from "react";

/**
 * WHAT THE FUME — ProductCard.
 * The signature commerce tile: scene name in quotes (mono caps), a type label,
 * scent notes, and a mono price. Falls back to a paper gradient + "WTF" mark
 * when no image is supplied.
 */
export interface ProductCardProps extends HTMLAttributes<HTMLElement> {
  /** Scene name, rendered in quotes + mono caps, e.g. "DO NOT DISTURB". */
  scene: string;
  /** Type / format line, e.g. "EXTRAIT DE PARFUM · 50ML". */
  type?: string;
  /** Scent notes summary. */
  notes?: string;
  /** Price string (already formatted), e.g. "84,000". */
  price?: string;
  /** Currency label after the price. */
  currency?: string;
  /** Optional ranking ribbon, e.g. "BEST 01". */
  rank?: string;
  /** Product image src. */
  image?: string;
}

export declare function ProductCard(props: ProductCardProps): JSX.Element;
export default ProductCard;
