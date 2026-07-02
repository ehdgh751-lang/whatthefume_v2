import React from "react";

/**
 * WHAT THE FUME — Card
 * Neutral surface container. `hover` lifts it on pointer.
 */
export function Card({ hover = false, as: Tag = "div", className = "", children, ...props }) {
  const cls = ["wtf-card", hover && "wtf-card--hover", className].filter(Boolean).join(" ");
  return (
    <Tag className={cls} {...props}>
      {children}
    </Tag>
  );
}

export default Card;
