import { cometBuffer, cometLimits, cometStyle, createCometSimulation, type Comet } from "./goldenCometSimulation.ts";

const frameInterval = 1000 / 60;
const trailPixels = 296;
const trailHeight = 14;
const headPixels = 32;

// Cache one tail and one halo/head in a detached bitmap. Draws only scale and rotate them.
function makeSprites() {
  const atlas = document.createElement("canvas");
  atlas.width = trailPixels + headPixels;
  atlas.height = headPixels;
  const context = atlas.getContext("2d");
  if (!context) throw new Error("Canvas 2D sprite buffer is unavailable");
  const center = trailHeight / 2;
  const trail = context.createLinearGradient(0, 0, trailPixels, 0);
  trail.addColorStop(0, cometStyle.edge);
  trail.addColorStop(0.17, cometStyle.core);
  trail.addColorStop(0.47, cometStyle.trail + "D8");
  trail.addColorStop(0.75, cometStyle.trail + "55");
  trail.addColorStop(1, cometStyle.trail + "00");
  context.fillStyle = trail;
  context.beginPath();
  context.moveTo(0, 0);
  context.quadraticCurveTo(trailPixels * .35, center * .31, trailPixels, center);
  context.quadraticCurveTo(trailPixels * .35, center * 1.69, 0, trailHeight);
  context.closePath();
  context.fill();

  const midpoint = headPixels / 2;
  const headX = trailPixels + midpoint;
  const halo = context.createRadialGradient(headX, midpoint, 2.1, headX, midpoint, midpoint);
  halo.addColorStop(0, cometStyle.trail + "72");
  halo.addColorStop(0.55, cometStyle.trail + "36");
  halo.addColorStop(1, cometStyle.trail + "00");
  context.fillStyle = halo;
  context.fillRect(trailPixels, 0, headPixels, headPixels);

  context.fillStyle = cometStyle.edge;
  context.beginPath();
  context.arc(headX, midpoint, 6.4, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = cometStyle.head;
  context.beginPath();
  context.arc(headX, midpoint, 4.3, 0, Math.PI * 2);
  context.fill();
  return atlas;
}

export function createCometAnimation(canvas: HTMLCanvasElement, onUnavailable: () => void) {
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) throw new Error("Canvas 2D is unavailable");
  const atlas = makeSprites();
  const simulation = createCometSimulation();
  let width = 0;
  let height = 0;
  let scaleX = 1;
  let scaleY = 1;
  let frame: number | undefined;
  let previous: number | undefined;
  let next = 0;
  let enabled = false;
  let pageActive = true;
  let dirty = true;
  let disposed = false;
  let resolution: MediaQueryList | undefined;

  const invalidate = () => { dirty = true; };
  const fit = () => {
    width = Math.max(1, canvas.clientWidth);
    height = Math.max(1, canvas.clientHeight);
    const buffer = cometBuffer(width, height, window.devicePixelRatio);
    if (canvas.width !== buffer.width) canvas.width = buffer.width;
    if (canvas.height !== buffer.height) canvas.height = buffer.height;
    scaleX = buffer.width / width;
    scaleY = buffer.height / height;
    context.globalCompositeOperation = "source-over";
    simulation.resize(width, height);
    dirty = false;
  };
  const clear = () => {
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
  };
  const draw = ({ x, y, tailX, tailY, radius, width: coreWidth, length, opacity }: Comet) => {
    const padding = cometLimits.edgePadding;
    if (x > width + padding || y < -padding || x + tailX < -padding || y + tailY > height + padding) return;
    const u = tailX / length;
    const v = tailY / length;
    context.setTransform(u * scaleX, v * scaleY, -v * scaleX, u * scaleY, x * scaleX, y * scaleY);
    context.globalAlpha = opacity;
    context.drawImage(atlas, 0, 0, trailPixels, trailHeight, 0, -coreWidth, length, coreWidth * 2);
    const halo = radius * 3.2;
    if (x < -halo || y > height + halo) return;
    context.drawImage(atlas, trailPixels, 0, headPixels, headPixels, -halo, -halo, halo * 2, halo * 2);
  };
  const watchResolution = () => {
    resolution?.removeEventListener("change", watchResolution);
    resolution = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    resolution.addEventListener("change", watchResolution);
    invalidate();
  };

  const stop = () => {
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    frame = previous = undefined;
    next = 0;
  };
  const canRun = () => enabled && pageActive && !disposed && !document.hidden;
  const tick = (now: number) => {
    frame = undefined;
    if (!canRun()) return;
    try {
      if (now + 0.5 >= next) {
        if (dirty) fit();
        simulation.advance(previous === undefined ? 0 : (now - previous) / 1000);
        previous = now;
        // Retain the draw phase on fast displays, and reset it after a missed interval.
        next = (next && now - next < frameInterval ? next : now) + frameInterval;
        clear();
        for (let i = 0; i < simulation.active; i++) draw(simulation.comets[i]);
      }
      frame = window.requestAnimationFrame(tick);
    } catch {
      fail();
    }
  };
  const sync = () => {
    if (!canRun()) stop();
    else if (frame === undefined) frame = window.requestAnimationFrame(tick);
  };
  const pageHide = () => { pageActive = false; sync(); };
  const pageShow = () => { pageActive = true; invalidate(); sync(); };
  const dispose = () => {
    disposed = true;
    stop();
    resolution?.removeEventListener("change", watchResolution);
    window.removeEventListener("resize", invalidate);
    window.removeEventListener("pagehide", pageHide);
    window.removeEventListener("pageshow", pageShow);
    document.removeEventListener("visibilitychange", sync);
    canvas.removeEventListener("contextlost", fail);
    delete canvas.dataset.running;
    canvas.width = canvas.height = 1;
    atlas.width = atlas.height = 1;
  };
  const fail = () => {
    dispose();
    onUnavailable();
  };

  try {
    watchResolution();
    window.addEventListener("resize", invalidate, { passive: true });
    window.addEventListener("pagehide", pageHide);
    window.addEventListener("pageshow", pageShow);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("contextlost", fail);
  } catch (error) {
    dispose();
    throw error;
  }
  return {
    setEnabled(value: boolean) {
      enabled = value;
      if (enabled && !disposed) canvas.dataset.running = "";
      else delete canvas.dataset.running;
      sync();
      if (!enabled && !disposed && !document.hidden && width) clear();
    },
    dispose,
  };
}
