"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { DEFAULT_UNIT, MAX_LINES, clampQty, cleanSize, cleanUnit, describeEnquiry, lineKey } from "@/lib/enquiry";
import { createPersistentStore } from "@/lib/persistent-store";

// The enquiry list: which products a buyer wants a quote for, in which pack size,
// and roughly how many. Each product and size is its own line.
// Only ids, sizes, quantities and units are saved. Names always come from the catalogue.
//
// Each line also has its own `id`, which stays the same when its size changes, so
// React keeps the line (and keyboard focus in its size menu) in place.

const keyOf = (item) => lineKey(item.slug, item.size);

let lastId = 0;
const newId = () => `${Date.now().toString(36)}-${(lastId += 1)}`;

function sanitise(saved) {
  if (!Array.isArray(saved)) return [];
  const items = saved
    .filter((item) => typeof item?.slug === "string")
    .map(({ id, slug, size, qty, unit }) => ({
      id: typeof id === "string" && id ? id.slice(0, 40) : newId(),
      slug,
      size: cleanSize(slug, size),
      qty: clampQty(qty),
      unit: cleanUnit(unit),
    }));
  // Keep the first line for each product and size.
  return items.filter((item, index) => items.findIndex((other) => keyOf(other) === keyOf(item)) === index).slice(0, MAX_LINES);
}

const store = createPersistentStore("rantham.enquiry", { initial: [], sanitise });

const updateLine = (id, change) =>
  store.update((items) => items.map((item) => (item.id === id ? { ...item, ...change(item) } : item)));

const actions = {
  /** Adds a product in a pack size (its first size if none is given). If that line is already on the list, the quantity goes up. */
  addItem(slug, size, qty = 1, unit = DEFAULT_UNIT) {
    const line = { id: newId(), slug, size: cleanSize(slug, size), qty: clampQty(qty), unit: cleanUnit(unit) };
    store.update((items) => {
      if (!items.some((item) => keyOf(item) === keyOf(line))) return [...items, line].slice(-MAX_LINES);
      return items.map((item) => (keyOf(item) === keyOf(line) ? { ...item, qty: clampQty(item.qty + line.qty) } : item));
    });
  },

  /** Puts exactly this line on the list. Used by "Enquire Now". */
  setItem(slug, size, qty, unit) {
    const line = { id: newId(), slug, size: cleanSize(slug, size), qty: clampQty(qty), unit: cleanUnit(unit) };
    store.update((items) =>
      items.some((item) => keyOf(item) === keyOf(line))
        ? items.map((item) => (keyOf(item) === keyOf(line) ? { ...line, id: item.id } : item))
        : [...items, line].slice(-MAX_LINES),
    );
  },

  setQty(id, qty) {
    updateLine(id, () => ({ qty: clampQty(qty) }));
  },

  setUnit(id, unit) {
    updateLine(id, () => ({ unit: cleanUnit(unit) }));
  },

  /** Moves a line to another pack size. Sizes already on the list are offered as disabled, so lines never collide. */
  setSize(id, size) {
    store.update((items) => {
      const line = items.find((item) => item.id === id);
      if (!line) return items;
      const moved = { ...line, size: cleanSize(line.slug, size) };
      if (items.some((item) => item !== line && keyOf(item) === keyOf(moved))) return items;
      return items.map((item) => (item === line ? moved : item));
    });
  },

  removeItem(id) {
    store.update((items) => items.filter((item) => item.id !== id));
  },

  clearEnquiry() {
    store.update(() => []);
  },
};

const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const items = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const value = useMemo(
    () => ({
      ...describeEnquiry(items),
      has: (slug, size) => items.some((item) => keyOf(item) === lineKey(slug, cleanSize(slug, size))),
      ...actions,
    }),
    [items],
  );

  return <EnquiryContext value={value}>{children}</EnquiryContext>;
}

export function useEnquiry() {
  const enquiry = useContext(EnquiryContext);
  if (!enquiry) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return enquiry;
}
