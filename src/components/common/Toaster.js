"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useUI } from "@/context/UIContext";

const VISIBLE_MS = 4500;

export default function Toaster() {
  const { toast, hideToast } = useUI();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(hideToast, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast, hideToast]);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-5"
    >
      {toast && (
        <div
          key={toast.id}
          className="on-dark pointer-events-auto flex max-w-lg animate-[toast-in_0.35s_var(--ease-glide)] items-center gap-4 bg-forest-deep py-3 pr-2 pl-5 text-cream shadow-soft"
        >
          <p className="text-[0.98rem] leading-snug">{toast.message}</p>
          {toast.action?.href && (
            <Link
              href={toast.action.href}
              onClick={hideToast}
              className="shrink-0 py-2 font-semibold text-gold underline-offset-4 hover:underline"
            >
              {toast.action.label}
            </Link>
          )}
          {toast.action?.onClick && (
            <button
              type="button"
              onClick={() => {
                toast.action.onClick();
                hideToast();
              }}
              className="shrink-0 py-2 font-semibold text-gold underline-offset-4 hover:underline"
            >
              {toast.action.label}
            </button>
          )}
          <button type="button" onClick={hideToast} aria-label="Dismiss message" className="grid size-10 shrink-0 place-items-center">
            <X aria-hidden="true" className="size-4.5" />
          </button>
        </div>
      )}
    </div>
  );
}
