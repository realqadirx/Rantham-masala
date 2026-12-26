"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useId, useLayoutEffect, useState } from "react";
import Dialog from "@/components/common/Dialog";
import { DEFAULT_FILTERS, SORTS, filterProducts, filtersToQuery, parseFilters } from "@/lib/catalog";
import { plural } from "@/lib/format";
import FilterPanel from "./FilterPanel";
import ProductCard from "./ProductCard";

const PAGE_SIZE = 12;

/**
 * Passes filters from the URL up to the explorer. It sits in its own Suspense
 * boundary so the product grid itself can still be rendered ahead of time.
 */
function UrlFilters({ onRead }) {
  const query = useSearchParams().toString();

  useLayoutEffect(() => {
    // While someone types, this value can lag behind the address bar. Skip old ones.
    const latest = new URLSearchParams(window.location.search).toString();
    if (query === latest) onRead(parseFilters(new URLSearchParams(query)));
  }, [query, onRead]);

  return null;
}

/** Search, filters, sorting and the product grid. Pass `category` to fix it to one. */
export default function ShopExplorer({ category }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const sortId = useId();

  const readFromUrl = useCallback((next) => setFilters(next), []);

  function change(patch) {
    const next = { ...filters, ...patch };
    const query = filtersToQuery(next);
    setFilters(next);
    setVisible(PAGE_SIZE);
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }

  const clear = () => change({ ...DEFAULT_FILTERS, sort: filters.sort });

  const results = filterProducts({ ...filters, category: category ?? filters.category });
  const activeCount = ["category", "q"].filter((name) => filters[name].trim()).length;
  const shown = results.slice(0, visible);
  const panel = <FilterPanel filters={filters} onChange={change} showCategories={!category} />;

  return (
    <div className="wrap grid gap-x-14 py-8 lg:grid-cols-[16rem_1fr] lg:py-14">
      <Suspense fallback={null}>
        <UrlFilters onRead={readFromUrl} />
      </Suspense>

      <aside aria-label="Filters" className="hidden lg:block">
        {panel}
        {activeCount > 0 && (
          <button type="button" onClick={clear} className="link mt-6">
            Clear filters
          </button>
        )}
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-sand pb-5">
          <p role="status" className="text-ash">
            {plural(results.length, "product")}
          </p>
          <div className="flex items-center gap-3 max-sm:w-full">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-12 items-center gap-2 border border-forest px-4 font-semibold text-forest lg:hidden"
            >
              <SlidersHorizontal aria-hidden="true" className="size-4.5" />
              Filter{activeCount > 0 && ` (${activeCount})`}
            </button>
            <label htmlFor={sortId} className="text-ash max-sm:sr-only">
              Sort by
            </label>
            <select
              id={sortId}
              value={filters.sort}
              onChange={(event) => change({ sort: event.target.value })}
              className="control min-h-12 w-auto py-2 max-sm:flex-1"
            >
              {SORTS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="py-16 text-center">
            <h2 className="text-heading text-forest">Nothing fits those filters</h2>
            <p className="mt-2 text-ash">Try a different word, or send us a general enquiry.</p>
            <button type="button" onClick={clear} className="btn btn-forest mt-6">
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <h2 className="sr-only">Products</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-7 md:grid-cols-3 lg:gap-y-14">
              {shown.map((product, index) => (
                <li key={product.slug}>
                  <ProductCard slug={product.slug} eager={index < 3} />
                </li>
              ))}
            </ul>
            {results.length > visible && (
              <div className="mt-14 text-center">
                <p className="mb-4 text-ash">
                  Showing {shown.length} of {results.length}
                </p>
                <button type="button" onClick={() => setVisible(visible + PAGE_SIZE)} className="btn btn-outline">
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <Dialog open={drawerOpen} onClose={() => setDrawerOpen(false)} label="Filters" variant="drawer-left">
        <div className="flex h-full flex-col">
          <div className="flex h-17 shrink-0 items-center justify-between border-b border-sand pr-2 pl-5">
            <h2 className="text-[1.45rem] text-forest">Filter</h2>
            <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close filters" className="grid size-11 place-items-center">
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{panel}</div>
          <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-sand p-5">
            <button type="button" onClick={clear} disabled={activeCount === 0} className="btn btn-outline px-3">
              Clear
            </button>
            <button type="button" onClick={() => setDrawerOpen(false)} className="btn btn-primary px-3">
              Show {results.length}
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
