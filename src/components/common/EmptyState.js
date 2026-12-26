import Logo from "./Logo";

/** Pass heading="h1" when this is all the page shows. */
export default function EmptyState({ heading: Heading = "h2", title, text, children }) {
  return (
    <div className="wrap flex min-h-[26rem] flex-col items-center justify-center py-16 text-center">
      <Logo className="h-20 w-auto" />
      <Heading className="mt-6 text-heading text-forest">{title}</Heading>
      {text && <p className="mt-3 max-w-md text-lead text-ash">{text}</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}

/**
 * Shown for the instant before saved data has been read from the browser.
 * Pass tall when what replaces it is longer than the screen, so the footer
 * doesn't flash into view and then jump away.
 */
export function LoadingState({ label, tall = false }) {
  return (
    <div className={`wrap ${tall ? "min-h-[max(26rem,100svh)]" : "min-h-[26rem]"} py-16 text-center text-ash`} aria-busy="true">
      {label}
    </div>
  );
}
