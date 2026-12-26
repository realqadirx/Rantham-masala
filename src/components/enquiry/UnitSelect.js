"use client";

import { ENQUIRY_UNITS } from "@/data/site";

export default function UnitSelect({ value, onChange, label, id, className = "" }) {
  return (
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={id ? undefined : `Unit for ${label}`}
      className={`h-11 border border-[#a89a7e] bg-white px-3 text-[1rem] ${className}`}
    >
      {ENQUIRY_UNITS.map((unit) => (
        <option key={unit.value} value={unit.value}>
          {unit.label}
        </option>
      ))}
    </select>
  );
}
