// The cusped arch from the RANTHAM pack, drawn at any size. It frames photos and
// products across the site, like the window of a haveli.

const CUSPS = 4; // scallops on each side
const REACH = 0.16; // how far each side's circle centre sits past the middle
const FOIL = 0.6; // roundness of a scallop
const TIP = 0.05; // extra height of the pointed top

const point = ([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`;

export function archPath(width, height) {
  const shift = REACH * width;
  const centre = width / 2 + shift;
  const springLine = Math.sqrt(centre ** 2 - shift ** 2) + TIP * height;
  const sweep = Math.acos(shift / centre);

  // Points where the scallops meet, from the left wall up to the crown.
  const left = Array.from({ length: CUSPS }, (_, index) => {
    const angle = (sweep * index) / CUSPS;
    return [centre - centre * Math.cos(angle), springLine - centre * Math.sin(angle)];
  });
  const right = left.map(([x, y]) => [width - x, y]);

  const scallop = (from, to) => {
    const radius = (Math.hypot(to[0] - from[0], to[1] - from[1]) * FOIL).toFixed(2);
    return `A${radius} ${radius} 0 0 1 ${point(to)}`;
  };

  const last = left[CUSPS - 1];
  const dx = width / 2 - last[0];
  const dy = last[1];

  return [
    `M${point([0, height])}L${point(left[0])}`,
    ...left.slice(1).map((to, index) => scallop(left[index], to)),
    `C${point([last[0] - dx * 0.02, last[1] - dy * 0.62])} ${point([width / 2 - dx * 0.1, dy * 0.46])} ${point([width / 2, 0])}`,
    `C${point([width / 2 + dx * 0.1, dy * 0.46])} ${point([width - last[0] + dx * 0.02, last[1] - dy * 0.62])} ${point(right[CUSPS - 1])}`,
    ...right
      .slice(0, -1)
      .reverse()
      .map((to, index) => scallop(right[CUSPS - 1 - index], to)),
    `L${point([width, height])}Z`,
  ].join("");
}

// Width : height ratios in use. ArchDefs renders one clip path for each.
export const ARCH_RATIOS = {
  tall: [3, 4],
  card: [4, 5],
  door: [1, 2],
};
