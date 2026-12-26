"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { MAX_QTY, clampQty } from "@/lib/enquiry";

/** A quantity box for trade orders: type any number, or step with − and +.
 *  The typed text is kept while editing and settled on blur, so clearing the box
 *  to type "250" doesn't snap it back to 1 halfway. */
export default function QuantityStepper({ value, onChange, label, className = "" }) {
  const [draft, setDraft] = useState(null);
  const button =
    "grid size-11 shrink-0 place-items-center text-forest transition-colors hover:bg-cream-deep disabled:text-ash disabled:opacity-45 disabled:hover:bg-transparent";

  function commit(text) {
    setDraft(null);
    if (text.trim() !== "") onChange(clampQty(text));
  }

  return (
    <div
      role="group"
      aria-label={`Quantity of ${label}`}
      className={`inline-flex items-center border border-[#a89a7e] bg-white ${className}`}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="One less"
        className={button}
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label="Quantity"
        value={draft ?? String(value)}
        onChange={(event) => {
          const digits = event.target.value.replace(/\D/g, "").slice(0, String(MAX_QTY).length);
          setDraft(digits);
          if (digits !== "") onChange(clampQty(digits));
        }}
        onBlur={(event) => commit(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commit(event.currentTarget.value);
          }
        }}
        className="h-11 w-14 min-w-0 border-x border-sand bg-transparent text-center font-semibold tabular-nums outline-offset-[-2px]"
      />
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        aria-label="One more"
        className={button}
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
