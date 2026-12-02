export const cometStyle = {
  core: "#D99B32",
  trail: "#E9B64E",
  head: "#FFF0CC",
  edge: "#B77919",
} as const;

export const cometLimits = { pool: 18, pixels: 2_400_000, dimension: 4096, dpr: 1.5, step: 0.05, edgePadding: 10 } as const;

type Viewport = { width: number; height: number };

export type Comet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tailX: number;
  tailY: number;
  length: number;
  radius: number;
  width: number;
  opacity: number;
};

export function cometPopulation(width: number, height: number) {
  const area = width * height;
  if (width < 600 || height < 480) return Math.min(7, Math.max(4, Math.round(area / 56_000)));
  if (width < 1100) return Math.min(12, Math.max(7, Math.round(area / 86_000)));
  return Math.min(cometLimits.pool, Math.max(11, Math.round(area / 92_000)));
}

export function cometBuffer(width: number, height: number, dpr: number) {
  const scale = Math.min(dpr || 1, cometLimits.dpr, cometLimits.dimension / Math.max(width, height),
    Math.sqrt(cometLimits.pixels / (width * height)));
  return { width: Math.max(1, Math.floor(width * scale)), height: Math.max(1, Math.floor(height * scale)) };
}

function spawn(comet: Comet, view: Viewport, random: () => number, initial: boolean) {
  const angle = (25 + random() * 10) * Math.PI / 180;
  const speed = 105 + random() * 115;
  const length = 96 + random() * 86;
  const across = Math.sin(angle);
  const down = Math.cos(angle);
  comet.vx = -speed * across;
  comet.vy = speed * down;
  comet.tailX = length * across;
  comet.tailY = -length * down;
  comet.length = length;
  comet.radius = 1.9 + random() * 0.8;
  comet.width = 1.55 + random() * 0.85;
  comet.opacity = 0.64 + random() * 0.24;

  if (initial) {
    comet.x = random() * view.width;
    comet.y = random() * view.height;
    return;
  }
  const depth = 12 + random() * 75;
  if (random() * (view.width * down + view.height * across) < view.width * down) {
    comet.x = random() * view.width;
    comet.y = -depth;
  } else {
    comet.x = view.width + depth;
    comet.y = random() * view.height;
  }
}

export function createCometSimulation(random = Math.random) {
  const view = { width: 0, height: 0 };
  const comets: Comet[] = Array.from({ length: cometLimits.pool }, () =>
    ({ x: 0, y: 0, vx: 0, vy: 0, tailX: 0, tailY: 0, length: 0, radius: 0, width: 0, opacity: 0 }));
  let active = 0;

  return {
    comets,
    get active() { return active; },
    resize(width: number, height: number) {
      if (width === view.width && height === view.height) return;
      const next = cometPopulation(width, height);
      for (let i = 0; i < Math.min(active, next); i++) {
        comets[i].x *= width / view.width;
        comets[i].y *= height / view.height;
      }
      view.width = width;
      view.height = height;
      for (let i = active; i < next; i++) spawn(comets[i], view, random, true);
      active = next;
    },
    advance(seconds: number) {
      const delta = Math.max(0, Math.min(seconds, cometLimits.step));
      for (let i = 0; i < active; i++) {
        const comet = comets[i];
        comet.x += comet.vx * delta;
        comet.y += comet.vy * delta;
        if (comet.x + comet.tailX < -cometLimits.edgePadding || comet.y + comet.tailY > view.height + cometLimits.edgePadding) {
          spawn(comet, view, random, false);
        }
      }
    },
  };
}
