"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import AddToEnquiryButton from "@/components/enquiry/AddToEnquiryButton";
import UnitSelect from "@/components/enquiry/UnitSelect";
import { useEnquiry } from "@/context/EnquiryContext";
import { getProduct } from "@/data/products";
import { DEFAULT_UNIT } from "@/lib/enquiry";
import QuantityStepper from "./QuantityStepper";

/** Pack sizes as a row of buttons. They are real radio buttons, so arrow keys move between them. */
function SizePicker({ sizes, value, onChange }) {
  const name = useId();

  return (
    <fieldset>
      <legend className="mb-2 text-[0.98rem] text-ash">Pack size</legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <label key={size.value}>
            <input
              type="radio"
              name={name}
              value={size.value}
              checked={value === size.value}
              onChange={() => onChange(size.value)}
              className="peer sr-only"
            />
            <span className="grid h-11 min-w-21 place-items-center border border-[#a89a7e] bg-white px-4 font-semibold tabular-nums transition-colors peer-checked:border-forest peer-checked:bg-forest peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-(--ring) hover:border-forest">
              {size.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** The enquiry box on a product page. There are no prices: buyers say what they
 *  need and we reply with a quotation. */
export default function ProductPurchase({ slug }) {
  const router = useRouter();
  const unitId = useId();
  const { setItem } = useEnquiry();
  const product = getProduct(slug);
  const [size, setSize] = useState(product.sizes[0].value);
  const [qty, setQty] = useState(1);
  const [unit, setUnit] = useState(DEFAULT_UNIT);
  const pack = product.sizes.find(({ value }) => value === size);
  const label = `${product.name}, ${pack.label}`;

  function enquireNow() {
    setItem(slug, size, qty, unit);
    router.push("/enquiry");
  }

  return (
    <div>
      <p className="font-semibold">How much do you need?</p>
      <p className="mt-1 text-ash">An estimate is fine. We reply with prices, case sizes and supply terms.</p>

      {product.sizes.length > 1 ? (
        <div className="mt-5">
          <SizePicker sizes={product.sizes} value={size} onChange={setSize} />
        </div>
      ) : (
        <p className="mt-5">
          <span className="text-ash">Pack size:</span> <span className="font-semibold">{pack.label}</span>
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-end gap-3">
        <div>
          <p aria-hidden="true" className="mb-2 text-[0.98rem] text-ash">
            Quantity
          </p>
          <QuantityStepper value={qty} onChange={setQty} label={label} />
        </div>
        <div>
          <label htmlFor={unitId} className="mb-2 block text-[0.98rem] text-ash">
            Unit
          </label>
          <UnitSelect id={unitId} value={unit} onChange={setUnit} label={label} />
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={enquireNow} className="btn btn-primary">
          Enquire Now<span className="sr-only">: {label}</span>
        </button>
        <AddToEnquiryButton slug={slug} size={size} qty={qty} unit={unit} label="Add to Enquiry List" className="btn btn-forest" />
      </div>
    </div>
  );
}
