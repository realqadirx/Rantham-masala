import Image from "next/image";

// The RANTHAM Spices logo: the full-colour badge (two leaves over a gold-edged green flag).
// It is vector artwork (public/images/logo.svg), so it stays sharp at every size and on
// every screen. Size it with one dimension, such as "h-14 w-auto" or "w-full h-auto".
// next/image serves an SVG as it is, without the image optimiser.
//
// Pass title when the logo stands on its own; leave it out when the logo sits inside a
// link or next to text that already names RANTHAM, so screen readers don't hear it twice.

export default function Logo({ className = "", title, loading }) {
  return (
    <Image
      src="/images/logo.svg"
      width={490}
      height={460}
      alt={title ?? ""}
      loading={loading}
      className={className}
    />
  );
}
