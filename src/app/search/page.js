import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ProductCard from "@/components/products/ProductCard";
import { getFeatured, searchProducts } from "@/lib/catalog";
import { plural } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

const readQuery = async (searchParams) => {
  const { q } = await searchParams;
  return (Array.isArray(q) ? q[0] : (q ?? "")).trim().slice(0, 60);
};

export async function generateMetadata({ searchParams }) {
  const query = await readQuery(searchParams);
  return pageMetadata({
    title: query ? `Search: ${query}` : "Search",
    description: "Search RANTHAM masalas and spices by English or Hindi name.",
    path: "/search",
    noindex: true,
  });
}

function ProductList({ products }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard slug={product.slug} />
        </li>
      ))}
    </ul>
  );
}

export default async function SearchPage({ searchParams }) {
  const query = await readQuery(searchParams);
  const results = searchProducts(query);

  return (
    <div className="wrap pt-5 pb-20 lg:pt-7 lg:pb-28">
      <Breadcrumbs trail={[{ label: "Search" }]} />
      <h1 className="mt-6 text-title text-forest lg:mt-9">
        {query ? `Results for “${query}”` : "Search"}
      </h1>

      <Form action="/search" role="search" className="mt-7 flex max-w-xl gap-2.5">
        <input
          key={query}
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Garam masala, haldi, jeera…"
          aria-label="Search masalas and spices"
          maxLength={60}
          className="control flex-1"
        />
        <button type="submit" className="btn btn-forest px-5">
          <Search aria-hidden="true" className="size-4.5" />
          Search
        </button>
      </Form>

      {results.length > 0 && (
        <>
          <h2 className="mt-10 font-sans text-[1.0625rem] text-ash">{plural(results.length, "product")}</h2>
          <ProductList products={results} />
        </>
      )}

      {results.length === 0 && (
        <>
          {query && (
            <div className="mt-10 max-w-xl border-l-2 border-gold pl-5">
              <p className="font-serif text-[1.4rem] text-forest">We couldn’t find that one.</p>
              <p className="mt-2 text-ash">
                Check the spelling, try a shorter word, or use the Hindi name. You can also{" "}
                <Link href="/products" className="link">
                  browse everything
                </Link>{" "}
                or{" "}
                <Link href="/enquiry" className="link">
                  send us an enquiry
                </Link>
                .
              </p>
            </div>
          )}
          <h2 className="mt-14 text-heading text-forest">{query ? "Or start with one of these" : "Popular products"}</h2>
          <ProductList products={getFeatured().slice(0, 4)} />
        </>
      )}
    </div>
  );
}
