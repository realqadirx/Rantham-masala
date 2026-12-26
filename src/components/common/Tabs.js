"use client";

import { useId, useRef, useState } from "react";

/** Accessible tabs. Panels are rendered on the server and passed in as `content`. */
export default function Tabs({ label, tabs, className = "" }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const buttons = useRef([]);

  function handleKeyDown(event) {
    const moves = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next].focus();
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto border-b border-sand px-5 lg:mx-0 lg:gap-10 lg:px-0"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              buttons.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${baseId}-${tab.id}`}
            aria-selected={index === active}
            aria-controls={`${baseId}-${tab.id}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className="relative -mb-px shrink-0 py-3.5 font-serif text-[1.25rem] whitespace-nowrap text-ash transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-chilli after:transition-transform after:duration-500 after:ease-glide hover:text-forest focus-visible:-outline-offset-4 aria-selected:text-forest aria-selected:after:scale-x-100 lg:text-[1.45rem]"
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-${tab.id}-panel`}
          aria-labelledby={`${baseId}-${tab.id}`}
          hidden={index !== active}
          className="animate-[toast-in_0.5s_var(--ease-glide)] pt-9 lg:pt-12"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
