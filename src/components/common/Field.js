import { CircleAlert } from "lucide-react";

/** A labelled form control with its hint and error wired up for screen readers.
 *  `as` can be "input", "textarea" or "select" (pass <option>s as children). */
export default function Field({
  as: Control = "input",
  name,
  label,
  hint,
  error,
  optional = false,
  className = "",
  children,
  ...props
}) {
  const hintId = hint ? `${name}-hint` : null;
  const errorId = error ? `${name}-error` : null;

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block font-semibold">
        {label}
        {optional && <span className="font-normal text-ash"> (optional)</span>}
      </label>
      <Control
        id={name}
        name={name}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={[errorId, hintId].filter(Boolean).join(" ") || undefined}
        aria-required={optional ? undefined : "true"}
        className="control"
        {...props}
      >
        {children}
      </Control>
      {error && (
        <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-[0.98rem] leading-snug text-chilli">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-[0.98rem] leading-snug text-ash">
          {hint}
        </p>
      )}
    </div>
  );
}

/** Hidden from people, tempting to bots. Anything typed here rejects the form. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormMessage({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="flex items-start gap-2.5 border-l-2 border-chilli bg-white px-4 py-3 text-chilli-deep">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
