"use client";

import { useEffect, useRef } from "react";

/**
 * A modal built on the native <dialog>. The browser handles focus trapping, Escape
 * and returning focus. `variant` is "drawer-right", "drawer-left" or "sheet".
 */
export default function Dialog({ open, onClose, label, variant = "drawer-right", className = "", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        // A click on the dialog itself, not its contents, is a click on the backdrop.
        if (event.target === ref.current) onClose();
      }}
      className={`${variant === "sheet" ? "sheet" : `drawer ${variant}`} ${className}`}
    >
      {children}
    </dialog>
  );
}
