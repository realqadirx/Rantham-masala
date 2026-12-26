"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { useState } from "react";
import Dialog from "@/components/common/Dialog";
import { useUI } from "@/context/UIContext";
import { sizeTags } from "@/data/products";
import { getFeatured, searchProducts } from "@/lib/catalog";
import { plural } from "@/lib/format";

const SUGGESTIONS = ["Garam", "Paneer", "Chana", "Kali mirch", "Amchur", "Chaat"];
const MAX_RESULTS = 6;

function Result({ product }) {
  return (
    <li>
      <Link href={`/product/${product.slug}`} className="group flex items-center gap-4 p-2 transition-colors hover:bg-cream-deep">
        <span className="relative h-20 w-16 shrink-0">
          <Image src={product.image} alt="" fill sizes="64px" className="object-contain" />
        </span>
        <span className="min-w-0">
          <span className="block font-serif text-[1.15rem] leading-tight text-forest group-hover:text-chilli">
            {product.name}
          </span>
          <span lang="hi" className="block text-[0.9rem] text-gold-deep">
            {product.hindi}
          </span>
          <span className="block text-[0.95rem] text-ash tabular-nums">{sizeTags(product.sizes)} packs</span>
        </span>
      </Link>
    </li>
  );
}

export default function SearchOverlay() {
  const { panel, closePanel } = useUI();
  const [query, setQuery] = useState("");

  const typed = query.trim();
  const matches = typed ? searchProducts(typed) : [];
  const shown = typed ? matches.slice(0, MAX_RESULTS) : getFeatured().slice(0, 3);

  return (
    <Dialog open={panel === "search"} onClose={closePanel} label="Search" variant="sheet">
      <div
        className="wrap py-6 lg:py-10"
        onClick={(event) => {
          if (event.target.closest("a")) closePanel();
        }}
      >
        <div className="flex items-center gap-3 border-b-2 border-forest pb-2">
          <Search aria-hidden="true" className="size-6 shrink-0 text-forest" />
          <Form action="/search" role="search" onSubmit={closePanel} className="flex-1">
            <input
              type="search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search masalas and spices"
              aria-label="Search masalas and spices"
              autoComplete="off"
              enterKeyHint="search"
              maxLength={60}
              className="h-13 w-full bg-transparent font-serif text-[1.4rem] text-forest outline-none placeholder:text-ash lg:text-[1.8rem] [&::-webkit-search-cancel-button]:hidden"
            />
          </Form>
          <button type="button" onClick={closePanel} aria-label="Close search" className="grid size-11 shrink-0 place-items-center">
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>

        <p role="status" className="sr-only">
          {typed ? `${plural(matches.length, "product")} found` : ""}
        </p>

        {!typed && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-ash">Try</span>
            {SUGGESTIONS.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => setQuery(word)}
                className="min-h-10 border border-sand bg-white px-4 transition-colors hover:border-forest hover:text-forest"
              >
                {word}
              </button>
            ))}
          </div>
        )}

        {typed && matches.length === 0 ? (
          <div className="py-8">
            <p className="font-serif text-[1.4rem] text-forest">Nothing matches “{typed}”.</p>
            <p className="mt-2 text-ash">
              Try a shorter word, or the Hindi name: kali mirch, sonth and kasuri all work.
            </p>
            <Link href="/products" className="link mt-4 inline-block">
              Browse all products
            </Link>
          </div>
        ) : (
          <>
            <h2 className={typed ? "sr-only" : "mt-8 text-[1.2rem] text-forest"}>
              {typed ? "Matching products" : "Popular products"}
            </h2>
            <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((product) => (
                <Result key={product.slug} product={product} />
              ))}
            </ul>
            {matches.length > MAX_RESULTS && (
              <Link
                href={`/search?q=${encodeURIComponent(typed)}`}
                className="link mt-5 inline-flex items-center gap-2"
              >
                See all {matches.length} results
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </>
        )}
      </div>
    </Dialog>
  );
}
