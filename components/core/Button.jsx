import React from "react";

/**
 * WHAT THE FUME — Button
 * variants: primary (ink) · wine (signature oxblood) · outline · ghost
 * sizes: sm · md · lg
 */
export function Button({
  as: Tag = "button",
  variant = "primary",
  size = "md",
  block = false,
  className = "",
  children,
  ...props
}) {
  const cls = [
    "wtf-btn",
    `wtf-btn--${variant}`,
    size !== "md" && `wtf-btn--${size}`,
    block && "wtf-btn--block",
    className,
  ].filter(Boolean).join(" ");
  return (
    <Tag className={cls} {...props}>
      {children}
    </Tag>
  );
}

export default Button;
