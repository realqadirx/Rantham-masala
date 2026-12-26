"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BrandIcon from "@/components/common/BrandIcons";
import { buildWhatsAppUrl, isWhatsAppConfigured } from "@/services/whatsappService";

const ENQUIRY_MESSAGE = "Hello RANTHAM, I would like to make a trade enquiry about your products.";
// Space kept between the button and the controls it moves above.
const GAP = 12;

/**
 * Floating "enquire on WhatsApp" button, fixed to the bottom-right of every page.
 * Shows only when NEXT_PUBLIC_WHATSAPP_NUMBER is set.
 * It never covers anything marked data-float-avoid (the home slider's controls):
 * while one would sit under the button, the button moves up just above it.
 */
export default function WhatsAppButton() {
  const ref = useRef(null);
  const [lift, setLift] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const button = ref.current;
    if (!button) return undefined;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = button.getBoundingClientRect();
      // Where the button sits when it isn't lifted (the lift is its bottom margin).
      const bottom = rect.bottom + parseFloat(getComputedStyle(button).marginBottom);
      const top = bottom - rect.height;
      let next = 0;
      for (const target of document.querySelectorAll("[data-float-avoid]")) {
        const box = target.getBoundingClientRect();
        if (box.left < rect.right && box.right > rect.left && box.top < bottom && box.bottom > top) {
          next = Math.max(next, Math.ceil(bottom - box.top + GAP));
        }
      }
      setLift(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  if (!isWhatsAppConfigured()) return null;

  return (
    <a
      ref={ref}
      href={buildWhatsAppUrl(ENQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Send an enquiry on WhatsApp (opens in a new tab)"
      title="Send an enquiry on WhatsApp"
      style={lift ? { marginBottom: lift } : undefined}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_6px_20px_rgb(0_0_0/0.25)] transition-[translate,box-shadow,margin] duration-300 ease-glide hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgb(0_0_0/0.3)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-forest sm:right-6 sm:bottom-6 print:hidden"
    >
      <BrandIcon name="WhatsApp" className="size-7" />
    </a>
  );
}
