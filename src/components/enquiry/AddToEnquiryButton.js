"use client";

import { Check, ClipboardPlus } from "lucide-react";
import { useState } from "react";
import { useEnquiry } from "@/context/EnquiryContext";
import { useUI } from "@/context/UIContext";
import { findPackSize, getProduct } from "@/data/products";

const FEEDBACK_MS = 1800;

/** Adds a product to the enquiry list and shows a message with a link to it.
 *  Without a `size` it adds the first (smallest) pack size; buyers can change it in the list.
 *  `iconOnly` keeps the label for screen readers and shows just the icon. */
export default function AddToEnquiryButton({
  slug,
  size,
  qty = 1,
  unit,
  iconOnly = false,
  label = "Add to Enquiry",
  className = "btn btn-forest",
}) {
  const { addItem, has } = useEnquiry();
  const { openPanel, showToast } = useUI();
  const [added, setAdded] = useState(false);
  const product = getProduct(slug);
  const pack = findPackSize(product, size) ?? product.sizes[0];
  const item = `${product.name} (${pack.label})`;
  const onList = has(slug, pack.value);

  function handleClick() {
    addItem(slug, pack.value, qty, unit);
    setAdded(true);
    setTimeout(() => setAdded(false), FEEDBACK_MS);
    showToast(onList ? `${item}: quantity updated on your enquiry list` : `${item} added to your enquiry list`, {
      label: "View enquiry",
      onClick: () => openPanel("enquiry"),
    });
  }

  const Icon = added ? Check : ClipboardPlus;

  return (
    <button type="button" onClick={handleClick} className={className}>
      <Icon aria-hidden="true" className={iconOnly ? "size-5" : "size-4.5"} />
      <span className={iconOnly ? "sr-only" : undefined}>{added ? "Added" : label}</span>
      <span className="sr-only">
        : {product.name}, {pack.label}
      </span>
    </button>
  );
}
