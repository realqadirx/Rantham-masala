import { ARCH_RATIOS, archPath } from "@/lib/arch";

const shapes = Object.entries(ARCH_RATIOS).map(([name, [w, h]]) => {
  const height = (100 * h) / w;
  return { name, height, path: archPath(100, height) };
});

/** Shared clip paths. Rendered once, in the root layout. */
export function ArchDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        {shapes.map(({ name, height, path }) => (
          <clipPath key={name} id={`arch-${name}`} clipPathUnits="objectBoundingBox">
            <path d={path} transform={`scale(0.01 ${1 / height})`} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}

/** The arch as a drawn shape: a fine outline or a filled niche. */
export function ArchShape({ shape = "card", filled = false, className = "" }) {
  const { height, path } = shapes.find(({ name }) => name === shape);
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 100 ${height}`}
      preserveAspectRatio="none"
      className={`overflow-visible ${className}`}
    >
      <path
        d={path}
        fill={filled ? "currentColor" : "none"}
        stroke={filled ? "none" : "currentColor"}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A photo cut to the arch, with a gold line around it. */
export function ArchFrame({ shape = "card", outline = true, className = "", children }) {
  const [w, h] = ARCH_RATIOS[shape];
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      {outline && (
        <ArchShape
          shape={shape}
          className="pointer-events-none absolute -inset-x-2.5 -top-3.5 -bottom-2.5 h-[calc(100%+1.5rem)] w-[calc(100%+1.25rem)] text-gold"
        />
      )}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `url(#arch-${shape})` }}>
        {children}
      </div>
    </div>
  );
}
