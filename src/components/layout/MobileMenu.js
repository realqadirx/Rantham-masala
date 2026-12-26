"use client";

import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import Dialog from "@/components/common/Dialog";
import Logo from "@/components/common/Logo";
import { useUI } from "@/context/UIContext";
import { mainNav } from "@/data/navigation";

const row = "flex min-h-13 w-full items-center justify-between font-serif text-[1.35rem] text-forest";

export default function MobileMenu() {
  const { panel, closePanel } = useUI();

  return (
    <Dialog open={panel === "menu"} onClose={closePanel} label="Menu" variant="drawer-left">
      <div
        className="flex h-full flex-col"
        onClick={(event) => {
          if (event.target.closest("a")) closePanel();
        }}
      >
        <div className="flex h-17 shrink-0 items-center justify-between border-b border-sand pr-2 pl-5">
          {/* Lifted so the logo's name lines up with the close button (see Header). */}
          <Logo className="h-13 w-auto -translate-y-[9.5%]" />
          <button type="button" onClick={closePanel} aria-label="Close menu" className="grid size-11 place-items-center">
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-3">
          <ul className="divide-y divide-sand">
            {mainNav.map((item) => (
              <li key={item.label}>
                {item.items ? (
                  <details className="group">
                    <summary className={`${row} list-none [&::-webkit-details-marker]:hidden`}>
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className="size-5 text-gold-deep transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <ul className="pb-3">
                      {item.items.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="flex min-h-11 items-center pl-4 text-[1.08rem]">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} className={row}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-sand p-5">
          <Link href="/enquiry" className="btn btn-primary w-full">
            Send Enquiry
          </Link>
        </div>
      </div>
    </Dialog>
  );
}
