import React from "react";
import { Tag } from "../core/Tag";

/**
 * WHAT THE FUME — ProductCard
 * The brand signature: a scene-name in quotes, a type label, notes, price.
 */
export function ProductCard({ scene, type, notes, price, currency = "KRW", rank, image, className = "", ...props }) {
  return (
    <article className={`wtf-product ${className}`.trim()} {...props}>
      <div className="wtf-product__media">
        {rank && (
          <div className="wtf-product__rank">
            <Tag tone="solid">{rank}</Tag>
          </div>
        )}
        {image ? (
          <img src={image} alt={scene} />
        ) : (
          <span style={{ fontFamily: "var(--wtf-font-display)", fontSize: "var(--wtf-text-6xl)", color: "var(--wtf-smoke-300)", userSelect: "none" }}>
            WTF
          </span>
        )}
      </div>
      <div className="wtf-product__body">
        {type && <p className="wtf-product__type">{type}</p>}
        <h3 className="wtf-product__name">{"\u201C"}{scene}{"\u201D"}</h3>
        {notes && <p className="wtf-product__notes">{notes}</p>}
        <div className="wtf-product__foot">
          <p className="wtf-product__price">
            {price} <small>{currency}</small>
          </p>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
