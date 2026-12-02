import assert from "node:assert/strict";
import test from "node:test";
import { cometBuffer, cometLimits, cometPopulation, cometStyle, createCometSimulation } from "../src/utils/goldenCometSimulation.ts";
import { createCometAnimation } from "../src/utils/goldenCometAnimation.ts";

test("the shared palette and geometry describe down-left motion with an opposing trail", () => {
  assert.deepEqual(cometStyle, { core: "#D99B32", trail: "#E9B64E", head: "#FFF0CC", edge: "#B77919" });
  const scene = createCometSimulation(() => .53);
  scene.resize(1440, 900);
  const comet = scene.comets[0];
  const { x, y, vx, vy, tailX, tailY } = comet;
  assert.ok(vx < 0 && vy > 0 && tailX > 0 && tailY < 0);
  assert.ok(Math.abs(vx * tailY - vy * tailX) < 1e-8);
  assert.ok(Math.atan2(-vx, vy) * 180 / Math.PI >= 25);
  assert.ok(Math.atan2(-vx, vy) * 180 / Math.PI <= 35);
  scene.advance(.02);
  assert.equal(comet.x, x + vx * .02);
  assert.equal(comet.y, y + vy * .02);
});

test("shared comet dimensions preserve distinct heads and long trails at both ends of the range", () => {
  const samples = [0, 0.999999].map(value => {
    const scene = createCometSimulation(() => value);
    scene.resize(1440, 900);
    return scene.comets[0];
  });
  const [smallest, largest] = samples;
  assert.deepEqual(
    [smallest.length, smallest.radius, smallest.width * 2, smallest.opacity],
    [96, 1.9, 3.1, 0.64],
  );
  assert.deepEqual(
    [largest.length, largest.radius, largest.width * 2, largest.opacity].map(value => Number(value.toFixed(3))),
    [182, 2.7, 4.8, 0.88],
  );
});

test("elapsed-time integration agrees at 30, 60 and 120 Hz and caps interrupted frames", () => {
  const samples = [30, 60, 120].map(hz => {
    const scene = createCometSimulation(() => .5);
    scene.resize(1440, 900);
    for (let i = 0; i < hz; i++) scene.advance(1 / hz);
    return scene.comets[0];
  });
  for (const comet of samples) {
    assert.ok(Math.abs(comet.x - samples[0].x) < 1e-8);
    assert.ok(Math.abs(comet.y - samples[0].y) < 1e-8);
  }
  const scene = createCometSimulation(() => .5);
  scene.resize(1440, 900);
  const { y, vy } = scene.comets[0];
  scene.advance(50);
  assert.equal(scene.comets[0].y - y, (y + vy * cometLimits.step) - y);
});

test("particles recycle beyond their complete tail and reuse the same bounded pool", () => {
  let seed = 319;
  const scene = createCometSimulation(() => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296));
  scene.resize(1440, 900);
  const pool = scene.comets.slice();
  const comet = pool[0];
  comet.x = 500;
  comet.y = 907;
  scene.advance(0);
  assert.equal(comet.y, 907);
  comet.y = 900 + cometLimits.edgePadding - comet.tailY;
  scene.advance(0);
  assert.equal(comet.x, 500);
  comet.y += 1;
  scene.advance(0);
  assert.ok(comet.y < 0 || comet.x > 1440);
  for (let i = 0; i < 25_000; i++) scene.advance(1 / 60);
  scene.resize(390, 844);
  assert.equal(scene.active, 6);
  scene.resize(2560, 1440);
  assert.equal(scene.active, cometLimits.pool);
  assert.equal(scene.comets.length, pool.length);
  for (let i = 0; i < pool.length; i++) assert.equal(scene.comets[i], pool[i]);
});

test("responsive population and backing buffers are capped even on high-DPR displays", () => {
  assert.equal(cometPopulation(320, 720), 4);
  assert.equal(cometPopulation(390, 844), 6);
  assert.equal(cometPopulation(768, 1024), 9);
  assert.equal(cometPopulation(1440, 900), 14);
  assert.deepEqual(cometBuffer(390, 844, 3), { width: 585, height: 1266 });
  for (const [width, height] of [[1920, 1080], [7680, 4320], [8000, 600]]) {
    const buffer = cometBuffer(width, height, 4);
    assert.ok(buffer.width * buffer.height <= cometLimits.pixels);
    assert.ok(Math.max(buffer.width, buffer.height) <= cometLimits.dimension);
  }
});

function animationFixture(t) {
  const restores = [];
  function setGlobal(name, value) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    restores.push(() => original ? Object.defineProperty(globalThis, name, original) : Reflect.deleteProperty(globalThis, name));
  }
  function trackEvents(target) {
    const listeners = new Map();
    const add = target.addEventListener.bind(target);
    const remove = target.removeEventListener.bind(target);
    target.addEventListener = (name, callback, flags) => { listeners.set(name, callback); add(name, callback, flags); };
    target.removeEventListener = (name, callback) => {
      if (listeners.get(name) === callback) listeners.delete(name);
      remove(name, callback);
    };
    return listeners;
  }
  const doc = Object.assign(new EventTarget(), { hidden: false });
  const resolution = new EventTarget();
  const win = Object.assign(new EventTarget(), { devicePixelRatio: 2, matchMedia: () => resolution });
  const canvas = Object.assign(new EventTarget(), { width: 1, height: 1, clientWidth: 390, clientHeight: 844, dataset: {} });
  const listeners = [doc, resolution, win, canvas].map(trackEvents);
  const frames = new Map();
  let frameId = 0;
  win.requestAnimationFrame = fn => { frames.set(++frameId, fn); return frameId; };
  win.cancelAnimationFrame = id => frames.delete(id);
  const gradient = { addColorStop() {} };
  let draws = 0;
  let gradients = 0;
  let point;
  const drawingContext = {
    setTransform(a, b, c, d, x, y) { point = [x, y]; }, resetTransform() {},
    clearRect() { draws++; }, drawImage() {},
    createLinearGradient() { gradients++; return gradient; },
    createRadialGradient() { gradients++; return gradient; }, beginPath() {}, moveTo() {}, quadraticCurveTo() {},
    closePath() {}, fill() {}, fillRect() {}, arc() {},
  };
  canvas.getContext = () => drawingContext;
  const atlas = { width: 1, height: 1, getContext: () => drawingContext };
  doc.createElement = () => atlas;
  setGlobal("window", win);
  setGlobal("document", doc);
  t.after(() => restores.forEach(restore => restore()));
  return {
    canvas, doc, win, resolution, listeners, frames, atlas,
    get draws() { return draws; },
    get gradients() { return gradients; },
    get point() { return point; },
    frame(now) {
      const pending = [...frames.values()];
      frames.clear();
      for (const tick of pending) tick(now);
    },
  };
}

test("one scheduler caps drawing, suspends work, preserves positions, and cleans up after strict replay", t => {
  const f = animationFixture(t);
  t.mock.method(Math, "random", () => .5);
  let animation = createCometAnimation(f.canvas, assert.fail);
  animation.setEnabled(true);
  animation.dispose();
  assert.equal(f.frames.size, 0);
  assert.ok(f.listeners.every(list => list.size === 0));
  animation = createCometAnimation(f.canvas, assert.fail);
  animation.setEnabled(true);
  animation.setEnabled(true);
  assert.equal(f.frames.size, 1);
  const gradients = f.gradients;
  for (let i = 0; i < 144; i++) f.frame(i * 1000 / 144);
  assert.equal(f.draws, 60);
  assert.equal(f.gradients, gradients);
  const point = f.point;
  f.doc.hidden = true;
  f.doc.dispatchEvent(new Event("visibilitychange"));
  assert.equal(f.frames.size, 0);
  f.frame(55_000);
  assert.equal(f.draws, 60);
  f.doc.hidden = false;
  f.doc.dispatchEvent(new Event("visibilitychange"));
  f.frame(55_100);
  assert.deepEqual(f.point, point);
  f.canvas.clientWidth = 844;
  f.canvas.clientHeight = 390;
  f.win.dispatchEvent(new Event("resize"));
  f.win.dispatchEvent(new Event("resize"));
  f.frame(55_120);
  assert.deepEqual([f.canvas.width, f.canvas.height], [1266, 585]);
  f.win.devicePixelRatio = 1;
  f.resolution.dispatchEvent(new Event("change"));
  f.frame(55_140);
  assert.deepEqual([f.canvas.width, f.canvas.height], [844, 390]);
  animation.setEnabled(false);
  f.win.dispatchEvent(new Event("pageshow"));
  assert.equal(f.frames.size, 0);
  animation.dispose();
  assert.ok(f.listeners.every(list => list.size === 0));
  assert.deepEqual([f.canvas.width, f.canvas.height], [1, 1]);
  assert.deepEqual([f.atlas.width, f.atlas.height], [1, 1]);
});

test("the scheduler handles a missing or lost rendering context", t => {
  const f = animationFixture(t);
  const getContext = f.canvas.getContext;
  f.canvas.getContext = () => null;
  assert.throws(() => createCometAnimation(f.canvas, assert.fail), /unavailable/);
  assert.ok(f.listeners.every(list => list.size === 0));
  f.canvas.getContext = getContext;
  const fail = t.mock.fn();
  const animation = createCometAnimation(f.canvas, fail);
  animation.setEnabled(true);
  f.canvas.dispatchEvent(new Event("contextlost"));
  assert.equal(fail.mock.callCount(), 1);
  assert.equal(f.frames.size, 0);
  assert.ok(f.listeners.every(list => list.size === 0));
});
