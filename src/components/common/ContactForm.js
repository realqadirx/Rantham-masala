"use client";

import { CircleCheck, LoaderCircle } from "lucide-react";
import { useSubmission } from "@/lib/use-submission";
import { CONTACT_TOPICS, validateContact } from "@/lib/validation";
import Field, { FormMessage, Honeypot } from "./Field";

export default function ContactForm() {
  const { status, message, errors, submit, fail, clearError } = useSubmission("/api/contact");
  const sending = status === "sending";

  const field = (name) => ({ name, error: errors[name], onChange: () => clearError(name) });

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const check = validateContact(fields);

    if (!check.valid) {
      fail(check.errors, "Please check the highlighted fields.");
      form.elements[Object.keys(check.errors)[0]]?.focus();
      return;
    }
    await submit(fields);
  }

  if (status === "sent") {
    return (
      <div role="status" className="bg-white p-8">
        <CircleCheck aria-hidden="true" className="size-9 text-forest" />
        <p className="mt-4 font-serif text-[1.6rem] leading-tight text-forest">{message}</p>
        <p className="mt-2 text-ash">We’ll reply to the email address you gave us.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <Field {...field("name")} label="Full name" autoComplete="name" className="sm:col-span-2" />
      <Field {...field("email")} label="Email address" type="email" autoComplete="email" placeholder="name@example.com" />
      <Field {...field("mobile")} label="Mobile number" type="tel" autoComplete="tel" placeholder="98765 43210" optional />
      <Field {...field("topic")} as="select" label="What’s it about?" className="sm:col-span-2">
        <option value="">Choose a topic</option>
        {CONTACT_TOPICS.map((topic) => (
          <option key={topic}>{topic}</option>
        ))}
      </Field>
      <Field
        {...field("message")}
        as="textarea"
        rows={6}
        maxLength={1500}
        label="Your message"
        hint="If it’s about an enquiry you sent, include the reference."
        className="sm:col-span-2"
      />
      <div aria-live="assertive" className="sm:col-span-2">
        <FormMessage>{status === "failed" ? message : ""}</FormMessage>
      </div>
      <button type="submit" disabled={sending} className="btn btn-primary justify-self-start sm:col-span-2">
        {sending && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
        {sending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
