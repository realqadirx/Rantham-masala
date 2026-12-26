"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArchShape } from "@/components/common/Arch";

const isPack = (src) => src.includes("/products/");

/** Swipeable product photos with thumbnails. Packs stand in a niche tinted with the
 *  product colour; photos fill the frame. */
export default function ProductGallery({ images, name }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);

  function show(index) {
    track.current.scrollTo({ left: index * track.current.clientWidth, behavior: "smooth" });
  }

  return (
    <div role="group" aria-label={`Photos of ${name}`}>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={`${images.length} photos, scroll sideways`}
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          setCurrent(Math.round(scrollLeft / clientWidth));
        }}
        className="no-scrollbar relative flex snap-x snap-mandatory overflow-x-auto"
      >
        {images.map(({ src, alt }, index) => (
          <li key={src} className="relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden bg-cream-deep sm:aspect-square lg:aspect-[4/5]">
            {isPack(src) && (
              <ArchShape
                shape="tall"
                filled
                className="niche absolute inset-x-[7%] bottom-0 mx-auto h-[95%] w-[86%] sm:max-lg:w-[64%]"
              />
            )}
            <Image
              src={src}
              alt={alt}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              sizes="(min-width: 1024px) 46vw, 94vw"
              quality={82}
              className={isPack(src) ? "translate-y-[3%] object-contain" : "object-cover"}
            />
          </li>
        ))}
      </ul>

      <ul className="mt-3 grid grid-cols-4 gap-3">
        {images.map(({ src }, index) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => show(index)}
              aria-label={`Show photo ${index + 1} of ${images.length}`}
              aria-current={index === current ? "true" : undefined}
              className="relative block aspect-square w-full overflow-hidden bg-cream-deep ring-forest ring-offset-2 ring-offset-cream transition-shadow aria-current:ring-2"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 11vw, 22vw"
                quality={70}
                className={isPack(src) ? "scale-105 object-contain" : "object-cover"}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
