"use client";

import Image from "next/image";
import Link from "next/link";
import QuantityStepper from "@/components/products/QuantityStepper";
import { useEnquiry } from "@/context/EnquiryContext";
import { getProduct } from "@/data/products";
import SizeSelect from "./SizeSelect";
import UnitSelect from "./UnitSelect";

export default function EnquiryLine({ line, large = false }) {
  const { lines, setQty, setUnit, setSize, removeItem } = useEnquiry();
  const { sizes } = getProduct(line.slug);
  const label = `${line.name}, ${line.packSize}`;
  const taken = lines.filter((other) => other.slug === line.slug).map((other) => other.size);

  return (
    <li className="flex gap-4 py-5 sm:gap-5" style={{ "--tint": line.colour }}>
      <Link
        href={`/product/${line.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={`niche-fill relative shrink-0 overflow-hidden ${large ? "h-30 w-24 sm:h-36 sm:w-29" : "h-25 w-20"}`}
      >
        <Image src={line.image} alt="" fill sizes="120px" className="scale-110 object-contain" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/product/${line.slug}`}
              className={`block font-serif leading-tight text-forest hover:text-chilli ${large ? "text-[1.2rem] sm:text-[1.4rem]" : "text-[1.15rem]"}`}
            >
              {line.name}
            </Link>
            {sizes.length > 1 ? (
              <SizeSelect
                sizes={sizes}
                value={line.size}
                onChange={(size) => setSize(line.id, size)}
                label={line.name}
                taken={taken}
                className="mt-2"
              />
            ) : (
              <p className="mt-1 text-[0.98rem] text-ash">{line.packSize} pack</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => removeItem(line.id)}
            className="min-h-11 shrink-0 text-[0.98rem] text-ash underline decoration-sand underline-offset-4 transition-colors hover:text-chilli"
          >
            Remove<span className="sr-only"> {label}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <QuantityStepper value={line.qty} onChange={(qty) => setQty(line.id, qty)} label={label} />
          <UnitSelect value={line.unit} onChange={(unit) => setUnit(line.id, unit)} label={label} />
        </div>
      </div>
    </li>
  );
}
