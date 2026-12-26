"use client";

import { Check, CircleAlert } from "lucide-react";
import { Honeypot } from "@/components/common/Field";
import { useSubmission } from "@/lib/use-submission";
import { validateNewsletter } from "@/lib/validation";

export default function NewsletterForm() {
  const { status, message, errors, submit, fail, clearError } = useSubmission("/api/newsletter");
  const problem = errors.email || (status === "failed" ? message : "");

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const check = validateNewsletter(fields);
    if (!check.valid) {
      fail(check.errors);
      return;
    }
    await submit(fields);
  }

  if (status === "sent") {
    return (
      <p role="status" className="flex items-center gap-3 font-serif text-[1.3rem]">
        <Check aria-hidden="true" className="size-6 shrink-0" />
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative">
      <Honeypot />
      <label htmlFor="newsletter-email" className="mb-1.5 block font-semibold">
        Your email address
      </label>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          onChange={() => clearError("email")}
          aria-invalid={problem ? "true" : undefined}
          aria-describedby={problem ? "newsletter-problem" : undefined}
          className="control border-forest sm:flex-1"
        />
        <button type="submit" disabled={status === "sending"} className="btn btn-forest">
          {status === "sending" ? "Signing up…" : "Sign up"}
        </button>
      </div>
      {problem && (
        <p
          id="newsletter-problem"
          role="alert"
          className="mt-2 flex items-start gap-1.5 leading-snug font-semibold text-charcoal"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          {problem}
        </p>
      )}
    </form>
  );
}
