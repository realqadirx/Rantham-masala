"use client";

import Link from "next/link";
import { X } from "lucide-react";
import Dialog from "@/components/common/Dialog";
import Logo from "@/components/common/Logo";
import { useEnquiry } from "@/context/EnquiryContext";
import { useUI } from "@/context/UIContext";
import { plural } from "@/lib/format";
import EnquiryLine from "./EnquiryLine";

export default function EnquiryDrawer() {
  const { panel, closePanel } = useUI();
  const { lines, count } = useEnquiry();

  return (
    <Dialog open={panel === "enquiry"} onClose={closePanel} label="Enquiry list">
      <div
        className="flex h-full flex-col"
        onClick={(event) => {
          if (event.target.closest("a")) closePanel();
        }}
      >
        <div className="flex h-17 shrink-0 items-center justify-between border-b border-sand pr-2 pl-5 sm:pl-6">
          <h2 className="text-[1.45rem] text-forest">
            Enquiry list
            {count > 0 && <span className="ml-2 font-sans text-[1rem] text-ash">{plural(count, "item")}</span>}
          </h2>
          <button
            type="button"
            onClick={closePanel}
            aria-label="Close enquiry list"
            className="grid size-11 place-items-center"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <Logo className="h-16 w-auto" />
            <p className="mt-5 font-serif text-[1.45rem] text-forest">Your enquiry list is empty</p>
            <p className="mt-2 text-ash">
              Add the products you want prices for, or send us a general enquiry.
            </p>
            <div className="mt-6 grid gap-2.5">
              <Link href="/products" className="btn btn-primary">
                Browse products
              </Link>
              <Link href="/enquiry" className="btn btn-outline">
                Send a general enquiry
              </Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-sand overflow-y-auto overscroll-contain px-5 sm:px-6">
              {lines.map((line) => (
                <EnquiryLine key={line.id} line={line} />
              ))}
            </ul>
            <div className="shrink-0 border-t border-sand bg-white px-5 py-5 sm:px-6">
              <p className="text-[1rem] leading-snug text-ash">
                Quantities are a guide. We reply with prices, case sizes and supply terms.
              </p>
              <div className="mt-4 grid gap-2.5">
                <Link href="/enquiry" className="btn btn-primary">
                  Send Enquiry
                </Link>
                <Link href="/products" className="btn btn-outline">
                  Add more products
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
