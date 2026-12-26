"use client";

import { Search } from "lucide-react";
import { useId } from "react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

const categoryOptions = categories.map(({ slug, name }) => ({
  value: slug,
  label: name,
  count: products.filter((product) => product.categories.includes(slug)).length,
}));

function RadioGroup({ legend, allLabel, options, value, onChange }) {
  const name = useId();
  return (
    <fieldset className="border-t border-sand pt-5">
      <legend className="float-left mb-2 w-full font-serif text-[1.2rem] text-forest">{legend}</legend>
      <div className="clear-both">
        {[{ value: "", label: allLabel }, ...options].map((option) => (
          <label key={option.value} className="flex min-h-10 items-center gap-3 hover:text-chilli">
            <input
              type="radio"
              name={name}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="size-4.5 accent-forest"
            />
            <span className="flex-1">{option.label}</span>
            {option.count !== undefined && <span className="text-[0.95rem] text-ash">{option.count}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function FilterPanel({ filters, onChange, showCategories }) {
  const searchId = useId();

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor={searchId} className="mb-2 block font-serif text-[1.2rem] text-forest">
          Search
        </label>
        <div className="relative">
          <input
            id={searchId}
            type="search"
            value={filters.q}
            onChange={(event) => onChange({ q: event.target.value })}
            placeholder="Garam masala, amchur…"
            autoComplete="off"
            maxLength={60}
            className="control pr-11"
          />
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-ash" />
        </div>
      </div>

      {showCategories && (
        <RadioGroup
          legend="Category"
          allLabel="All categories"
          options={categoryOptions}
          value={filters.category}
          onChange={(category) => onChange({ category })}
        />
      )}
    </div>
  );
}
