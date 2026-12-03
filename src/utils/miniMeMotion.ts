type Point = { x: number; y: number };
type Direction = -1 | 1;
type Bounds = { left: number; right: number; top: number; bottom: number };

export type MiniMeMotion = { position: Point; velocity: Point; facing: Direction; walking: boolean };
export type MiniMeTarget = { position: Point; side: Direction };

export const miniMe = {
  height: 82, // The 128px source canvas includes transparent padding around the 72px artwork.
  aspectRatio: 89 / 128,
  minViewportWidth: 640,
  minViewportHeight: 400,
  edge: 4,
  cursorGap: 68,
  cursorDrop: 24,
  sideSwitchGap: 44,
  walkSpeed: 136,
  fastSpeed: 320,
  acceleration: 780,
  arrival: 8,
  wake: 14,
  flipSpeed: 22,
  maxDelta: 0.05,
  idle: { count: 4, interval: 190, first: 0 },
  walk: { count: 6, interval: 135, first: 4 },
} as const;

const stopped = { x: 0, y: 0 };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function miniMeBounds(width: number, height: number): Bounds | null {
  if (!Number.isFinite(width) || !Number.isFinite(height) ||
    width < miniMe.minViewportWidth || height < miniMe.minViewportHeight) return null;
  const halfWidth = miniMe.height * miniMe.aspectRatio / 2;
  const halfHeight = miniMe.height / 2;
  return {
    left: halfWidth + miniMe.edge, right: width - halfWidth - miniMe.edge,
    top: halfHeight + miniMe.edge, bottom: height - halfHeight - miniMe.edge,
  };
}

export function miniMeTarget(cursor: Point, bounds: Bounds, preferred: Direction): MiniMeTarget | null {
  if (!Number.isFinite(cursor.x) || !Number.isFinite(cursor.y)) return null;
  const x = clamp(cursor.x, 0, bounds.left + bounds.right);
  const y = clamp(cursor.y, 0, bounds.top + bounds.bottom);
  const preferredX = clamp(x + preferred * miniMe.cursorGap, bounds.left, bounds.right);
  const otherX = clamp(x - preferred * miniMe.cursorGap, bounds.left, bounds.right);
  const switchSide = Math.abs(preferredX - x) < miniMe.sideSwitchGap && Math.abs(otherX - x) > miniMe.cursorGap - 1;
  return {
    position: { x: switchSide ? otherX : preferredX, y: clamp(y + miniMe.cursorDrop, bounds.top, bounds.bottom) },
    side: switchSide ? preferred === 1 ? -1 : 1 : preferred,
  };
}

export function parkMiniMe(position: Point, bounds: Bounds, facing: Direction): MiniMeMotion {
  return {
    position: { x: clamp(position.x, bounds.left, bounds.right), y: clamp(position.y, bounds.top, bounds.bottom) },
    velocity: stopped, facing, walking: false,
  };
}

export function advanceMiniMe(motion: MiniMeMotion, target: Point, bounds: Bounds, elapsed: number): MiniMeMotion {
  if (!Number.isFinite(elapsed) || elapsed <= 0 || !Number.isFinite(target.x) || !Number.isFinite(target.y)) return motion;
  const dt = Math.min(elapsed, miniMe.maxDelta);
  const { position, velocity } = motion;
  const dx = target.x - position.x;
  const dy = target.y - position.y;
  const distance = Math.hypot(dx, dy);
  if (distance <= (motion.walking ? miniMe.arrival : miniMe.wake)) {
    return motion.walking ? parkMiniMe(position, bounds, motion.facing) : motion;
  }

  const hurry = clamp((distance - 100) / 150, 0, 1);
  const speed = Math.min(miniMe.walkSpeed + hurry * (miniMe.fastSpeed - miniMe.walkSpeed),
    Math.sqrt(2 * miniMe.acceleration * (distance - miniMe.arrival)));
  const changeX = dx / distance * speed - velocity.x;
  const changeY = dy / distance * speed - velocity.y;
  const steering = Math.min(1, miniMe.acceleration * dt / Math.hypot(changeX, changeY));
  const vx = velocity.x + changeX * steering;
  const vy = velocity.y + changeY * steering;
  const travelTime = Math.min(dt, distance / Math.hypot(vx, vy));
  const x = position.x + vx * travelTime;
  const y = position.y + vy * travelTime;
  const next = { x: clamp(x, bounds.left, bounds.right), y: clamp(y, bounds.top, bounds.bottom) };
  const facing = Math.abs(vx) >= miniMe.flipSpeed ? (vx < 0 ? -1 : 1) : motion.facing;
  if (Math.hypot(target.x - next.x, target.y - next.y) <= miniMe.arrival) return parkMiniMe(next, bounds, facing);
  return { position: next, velocity: { x: x === next.x ? vx : 0, y: y === next.y ? vy : 0 }, facing, walking: true };
}
