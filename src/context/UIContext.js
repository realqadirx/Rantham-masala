"use client";

import { createContext, useContext, useMemo, useState } from "react";

// Which overlay is open ("enquiry", "menu", "search" or null) and the current toast.

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [panel, setPanel] = useState(null);
  const [toast, setToast] = useState(null);

  const value = useMemo(
    () => ({
      panel,
      toast,
      openPanel: setPanel,
      closePanel: () => setPanel(null),
      // `action` is optional: { label, href } or { label, onClick }.
      showToast: (message, action) =>
        setToast((previous) => ({ id: (previous?.id ?? 0) + 1, message, action })),
      hideToast: () => setToast(null),
    }),
    [panel, toast],
  );

  return <UIContext value={value}>{children}</UIContext>;
}

export function useUI() {
  const ui = useContext(UIContext);
  if (!ui) throw new Error("useUI must be used inside UIProvider");
  return ui;
}
