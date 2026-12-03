import test from "node:test";
import assert from "node:assert/strict";
import { advanceMiniMe, miniMe, miniMeBounds, miniMeTarget, parkMiniMe } from "../src/utils/miniMeMotion.ts";

const bounds = miniMeBounds(1440, 900);
const frame = 1 / 60;
const origin = { x: 250, y: 330 };
const speed = ({ velocity }) => Math.hypot(velocity.x, velocity.y);
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test("follows a moving pointer with bounded acceleration, then brakes and stays idle", () => {
  let pet = parkMiniMe(origin, bounds, 1);
  let target;
  for (let i = 0; i < 220; i++) {
    target = miniMeTarget({ x: 500 + i * 2, y: 320 + i / 3 }, bounds, -1).position;
    const before = speed(pet);
    pet = advanceMiniMe(pet, target, bounds, frame);
    assert.ok(speed(pet) <= before + miniMe.acceleration * frame + 0.001);
  }
  assert.ok(pet.position.x > 700 && pet.walking && pet.facing === 1);
  let slowed = false;
  for (let i = 0; i < 120 && pet.walking; i++) {
    const before = speed(pet);
    pet = advanceMiniMe(pet, target, bounds, frame);
    slowed ||= pet.walking && speed(pet) < before;
  }
  assert.ok(slowed);
  assert.ok(distance(pet.position, target) <= miniMe.arrival);
  assert.ok(!pet.walking && speed(pet) === 0);
  assert.equal(advanceMiniMe(pet, target, bounds, frame), pet);
});

test("retains facing during vertical travel and only flips after horizontal reversal", () => {
  let pet = parkMiniMe(origin, bounds, 1);
  for (let i = 0; i < 15; i++) pet = advanceMiniMe(pet, { x: 250, y: 500 }, bounds, frame);
  assert.equal(pet.facing, 1);
  for (let i = 0; i < 15; i++) pet = advanceMiniMe(pet, { x: 500, y: 500 }, bounds, frame);
  pet = advanceMiniMe(pet, { x: 100, y: 420 }, bounds, frame);
  assert.equal(pet.facing, 1);
  for (let i = 0; i < 25; i++) pet = advanceMiniMe(pet, { x: 100, y: 420 }, bounds, frame);
  assert.equal(pet.facing, -1);
});

test("ignores small target jitter and starts walking again beyond the wake radius", () => {
  const parked = parkMiniMe(origin, bounds, -1);
  assert.equal(advanceMiniMe(parked, { x: origin.x + miniMe.wake, y: origin.y }, bounds, frame), parked);
  assert.equal(advanceMiniMe(parked, { x: origin.x + miniMe.wake + 1, y: origin.y }, bounds, frame).walking, true);
});

test("keeps the sprite and cursor separation inside the bounds at corners and on resize", () => {
  for (const x of [0, 1440]) for (const y of [0, 900]) {
    const cursor = { x, y };
    const target = miniMeTarget(cursor, bounds, x === 0 ? -1 : 1);
    assert.ok(Math.abs(cursor.x - target.position.x) >= miniMe.cursorGap - 1);
    assert.ok(target.position.y >= bounds.top && target.position.y <= bounds.bottom);
  }
  const smaller = miniMeBounds(640, 400);
  const pet = parkMiniMe({ x: 1400, y: 870 }, smaller, 1);
  assert.deepEqual(pet.position, { x: smaller.right, y: smaller.bottom });
  assert.equal(miniMeBounds(639, 400), null);
  assert.equal(miniMeBounds(640, 399), null);
  assert.equal(miniMeBounds(Infinity, 800), null);
});

test("handles invalid time and coordinates and clamps large positive deltas", () => {
  const parked = parkMiniMe(origin, bounds, 1);
  const point = { x: 1000, y: 700 };
  for (const elapsed of [NaN, Infinity, -1, 0]) assert.equal(advanceMiniMe(parked, point, bounds, elapsed), parked);
  assert.equal(miniMeTarget({ x: NaN, y: 1 }, bounds, 1), null);
  assert.equal(advanceMiniMe(parked, { x: 1, y: Infinity }, bounds, frame), parked);
  assert.deepEqual(miniMeTarget({ x: -1000, y: 2500 }, bounds, -1), miniMeTarget({ x: 0, y: 900 }, bounds, -1));
  assert.deepEqual(advanceMiniMe(parked, point, bounds, 100), advanceMiniMe(parked, point, bounds, miniMe.maxDelta));
});

test("parking on departure preserves position and cancels momentum before re-entry", () => {
  const initial = parkMiniMe(origin, bounds, 1);
  const moving = advanceMiniMe(initial, { x: 400, y: 430 }, bounds, frame);
  const parked = parkMiniMe(moving.position, bounds, moving.facing);
  assert.deepEqual(parked.position, moving.position);
  assert.equal(speed(parked), 0);
  assert.equal(parked.walking, false);
  assert.equal(advanceMiniMe(parked, { x: 150, y: 300 }, bounds, frame).walking, true);
});
