"use client";

/** Pack size for a line on the enquiry list. Sizes that already have their own line are disabled. */
export default function SizeSelect({ sizes, value, onChange, label, taken = [], className = "" }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={`Pack size for ${label}`}
      className={`h-11 border border-[#a89a7e] bg-white px-3 text-[1rem] font-semibold ${className}`}
    >
      {sizes.map((size) => {
        const onList = size.value !== value && taken.includes(size.value);
        return (
          <option key={size.value} value={size.value} disabled={onList}>
            {onList ? `${size.label} (on list)` : size.label}
          </option>
        );
      })}
    </select>
  );
}
