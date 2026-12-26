"use client";

import Link from "next/link";
import { useEffect } from "react";
import EmptyState from "@/components/common/EmptyState";

export default function ErrorPage({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="py-10">
      <EmptyState
        heading="h1"
        title="Something went wrong on this page"
        text="It’s on our side, not yours. Your enquiry list is safe."
      >
        <button type="button" onClick={() => retry()} className="btn btn-primary">
          Try again
        </button>
        <Link href="/" className="btn btn-outline">
          Go to the homepage
        </Link>
      </EmptyState>
    </div>
  );
}
