import Link from "next/link";
import EmptyState from "@/components/common/EmptyState";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="py-10">
      <EmptyState
        heading="h1"
        title="That page isn’t on our shelf"
        text="The link may be old, or the address may have a small mistake in it."
      >
        <Link href="/products" className="btn btn-primary">
          Browse all products
        </Link>
        <Link href="/" className="btn btn-outline">
          Go to the homepage
        </Link>
      </EmptyState>
    </div>
  );
}
