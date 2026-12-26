"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SWIPE_PX = 50;
const LOAD_REST_AFTER_MS = 2500;

/** Different crops for wide and narrow screens, through one <picture>. */
function SlideArt({ slide, first, active }) {
  const loading = first ? "eager" : "lazy";
  const shared = { alt: slide.alt, sizes: "100vw", quality: 75, loading };
  const wide = getImageProps({ ...shared, src: slide.wide, width: 2800, height: 1300 }).props;
  const { srcSet, ...tall } = getImageProps({ ...shared, src: slide.tall, width: 1080, height: 1440 }).props;

  return (
    <picture>
      <source media="(min-width: 64rem)" srcSet={wide.srcSet} sizes="100vw" />
      <source srcSet={srcSet} sizes="100vw" />
      <img
        {...tall}
        alt={slide.alt}
        fetchPriority={first ? "high" : "auto"}
        className={`absolute inset-0 size-full object-cover object-top lg:object-right ${
          active ? "motion-safe:animate-[hero-settle_7s_ease-out]" : ""
        }`}
      />
    </picture>
  );
}

/**
 * The homepage slider. The progress bar is the timer: when its CSS animation ends,
 * the next slide shows. Hover, focus and the pause button all pause that animation,
 * and with reduced motion it never starts.
 */
export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [moved, setMoved] = useState(false);
  const [loadRest, setLoadRest] = useState(false);
  const touchStart = useRef(null);

  // Let the first slide finish loading before fetching the photos behind it.
  useEffect(() => {
    const timer = setTimeout(() => setLoadRest(true), LOAD_REST_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  function show(next) {
    setIndex((next + slides.length) % slides.length);
    setMoved(true);
    setLoadRest(true);
  }

  function handleTouchEnd(event) {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > SWIPE_PX) show(index + (distance < 0 ? 1 : -1));
  }

  const control =
    "grid size-11 place-items-center border border-cream/35 text-cream transition-colors hover:border-gold hover:text-gold";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="group/hero on-dark relative bg-forest-deep text-cream"
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={handleTouchEnd}
    >
      <div aria-live={paused ? "polite" : "off"} className="grid overflow-hidden">
        {slides.map((slide, position) => {
          const active = position === index;
          const Heading = position === 0 ? "h1" : "h2";
          const rise = active && moved ? "motion-safe:animate-[hero-rise_0.9s_var(--ease-glide)_both]" : "";

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${position + 1} of ${slides.length}`}
              inert={!active}
              className={`relative col-start-1 row-start-1 flex min-h-[39rem] flex-col justify-end transition-opacity duration-1000 ease-glide md:min-h-[52rem] lg:h-[clamp(35rem,46vw,min(52rem,100svh-7rem))] lg:min-h-0 lg:justify-center ${
                active ? "z-10 opacity-100" : "opacity-0"
              }`}
            >
              {(position === 0 || loadRest) && (
                <SlideArt slide={slide} first={position === 0} active={active} />
              )}
              <div className="wrap relative pt-80 pb-24 md:pt-[30rem] lg:pt-0 lg:pb-12">
                <div className="max-w-[34rem] lg:max-w-[42%]">
                  <Heading
                    className={`text-[clamp(2.35rem,10.6vw,3.6rem)] leading-[1.04] lg:text-[clamp(2.9rem,0.4rem+4vw,5.1rem)] ${rise}`}
                  >
                    {slide.title}
                  </Heading>
                  <p className={`mt-4 max-w-[30rem] text-lead text-cream/90 lg:mt-6 lg:max-w-[21rem] xl:max-w-[30rem] ${rise} [animation-delay:0.1s]`}>
                    {slide.text}
                  </p>
                  <div className={`mt-6 flex flex-wrap gap-3 lg:mt-9 ${rise} [animation-delay:0.2s]`}>
                    <Link href={slide.primary.href} className="btn btn-primary max-sm:px-5">
                      {slide.primary.label}
                    </Link>
                    <Link href={slide.secondary.href} className="btn btn-outline-light px-5">
                      {slide.secondary.label}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-5 z-20 lg:bottom-8">
        <div data-float-avoid className="wrap flex items-center justify-between gap-4 max-[360px]:gap-2">
          <div className="flex gap-1.5">
            {slides.map((slide, position) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => show(position)}
                aria-label={`Show slide ${position + 1}: ${slide.title}`}
                aria-current={position === index ? "true" : undefined}
                className="group/dot flex h-11 w-12 items-center max-[360px]:w-9 lg:w-16"
              >
                <span className="relative h-0.5 w-full overflow-hidden bg-cream/35 transition-colors group-hover/dot:bg-cream/60">
                  {position === index && (
                    <span
                      key={index}
                      onAnimationEnd={() => show(index + 1)}
                      className={`absolute inset-0 origin-left animate-[hero-progress_7s_linear_both] bg-gold group-focus-within/hero:[animation-play-state:paused] group-hover/hero:[animation-play-state:paused] motion-reduce:animate-none ${
                        paused ? "[animation-play-state:paused]" : ""
                      }`}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play slides" : "Pause slides"}
              className={`${control} motion-reduce:hidden`}
            >
              {paused ? (
                <Play aria-hidden="true" className="size-4.5" />
              ) : (
                <Pause aria-hidden="true" className="size-4.5" />
              )}
            </button>
            <button type="button" onClick={() => show(index - 1)} aria-label="Previous slide" className={control}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" onClick={() => show(index + 1)} aria-label="Next slide" className={control}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
