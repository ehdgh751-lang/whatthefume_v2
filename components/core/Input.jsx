import React from "react";

/**
 * WHAT THE FUME — Input field with a mono uppercase label.
 */
export function Input({ label, id, invalid = false, hint, className = "", ...props }) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  const cls = ["wtf-input", invalid && "wtf-input--invalid", className].filter(Boolean).join(" ");
  return (
    <div className="wtf-field">
      {label && (
        <label htmlFor={inputId} className="wtf-label">
          {label}
        </label>
      )}
      <input id={inputId} aria-invalid={invalid || undefined} className={cls} {...props} />
      {hint && <p className={`wtf-hint${invalid ? " wtf-hint--invalid" : ""}`}>{hint}</p>}
    </div>
  );
}

export default Input;
