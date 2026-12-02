import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import {
  nextAppearanceCheck, parsePreference, readPreference, resolveAppearance,
  THEME_KEY, watchAutomaticAppearance,
} from "../src/theme.ts";

const startups = ["index.html", "public/404.html"].map(path => {
  const html = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  return [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(match => match[1]).find(script => script.includes(THEME_KEY));
});
const localTime = (hour, minute = 0, second = 0) => new Date(2026, 4, 12, hour, minute, second);
const cases = [
  [localTime(0), "dark"],
  [localTime(5, 59, 59), "dark"],
  [localTime(6), "light"],
  [localTime(12), "light"],
  [localTime(17, 59, 59), "light"],
  [localTime(18), "dark"],
];

test("the parser defaults to Auto and accepts only supported manual values", () => {
  for (const value of [null, "", "auto", "system", "Dark", " light"]) assert.equal(parsePreference(value), "auto");
  for (const value of ["light", "dark"]) assert.equal(parsePreference(value), value);
});

for (const [now, expected] of cases) {
  test(`local ${now.toTimeString().slice(0, 8)} resolves to ${expected} and matches the early theme script`, () => {
    assert.equal(resolveAppearance("auto", now), expected);
    for (const [startup, stored] of startups.flatMap(script =>
      [null, "auto", "light", "dark", "invalid", undefined].map(value => [script, value]))) {
      const root = { dataset: {} };
      const meta = {};
      runInNewContext(startup, {
        Date: class { getHours() { return now.getHours(); } },
        document: { documentElement: root, querySelector: () => meta },
        localStorage: { getItem: key => {
          assert.equal(key, THEME_KEY);
          if (stored === undefined) throw new Error("Storage unavailable");
          return stored;
        } },
      });
      const resolved = resolveAppearance(parsePreference(stored), now);
      assert.equal(root.dataset.theme, resolved);
      assert.equal(meta.content, resolved === "dark" ? "#000000" : "#FFFFFF");
    }
  });
}

test("the next timer aligns with morning and evening and is capped during the rest of the day", () => {
  assert.equal(nextAppearanceCheck(localTime(5, 59, 59)), 1000);
  assert.equal(nextAppearanceCheck(localTime(17, 59, 59)), 1000);
  assert.equal(nextAppearanceCheck(localTime(23, 59, 59)), 60_000);
  assert.equal(nextAppearanceCheck(localTime(0)), 60_000);
  assert.equal(nextAppearanceCheck(localTime(12)), 60_000);
});

test("DST spring and fall and a different local timezone use local 06:00 and 18:00 boundaries", () => {
  const moduleUrl = new URL("../src/theme.ts", import.meta.url).href;
  const script = `
    import assert from "node:assert/strict";
    import { resolveAppearance, nextAppearanceCheck } from "${moduleUrl}";
    for (const day of ["2026-03-08", "2026-11-01"]) {
      for (const [time, appearance] of [["00:00:00", "dark"], ["05:59:59", "dark"],
        ["06:00:00", "light"], ["17:59:59", "light"], ["18:00:00", "dark"]]) {
        const date = new Date(day + "T" + time);
        assert.equal(resolveAppearance("auto", date), appearance);
        if (time.endsWith("59:59")) assert.equal(nextAppearanceCheck(date), 1000);
      }
    }
    const instant = new Date("2026-03-08T10:00:00Z");
    assert.equal(resolveAppearance("auto", instant), process.env.EXPECTED_APPEARANCE);
  `;
  for (const [TZ, expected] of [["America/New_York", "light"], ["America/Los_Angeles", "dark"]]) {
    const result = spawnSync(process.execPath, ["--input-type=module", "-e", script], {
      encoding: "utf8", env: { ...process.env, TZ, EXPECTED_APPEARANCE: expected },
    });
    assert.equal(result.status, 0, result.stderr || result.error?.message);
  }
});

test("the Auto watcher reconciles timers, focus and lifecycle changes and removes its listeners", t => {
  t.mock.timers.enable({ apis: ["Date"], now: localTime(5, 59, 59) });
  const window = new EventTarget();
  const document = new EventTarget();
  let nextId = 0;
  const timers = new Map();
  window.setTimeout = (callback, delay) => {
    timers.set(++nextId, { callback, delay });
    return nextId;
  };
  window.clearTimeout = id => timers.delete(id);
  Object.assign(globalThis, { window, document });
  t.after(() => { delete globalThis.window; delete globalThis.document; });
  Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage unavailable"); } });
  assert.equal(readPreference(), "auto");
  const seen = [];
  const stop = watchAutomaticAppearance(appearance => seen.push(appearance));
  assert.deepEqual(seen, ["dark"]);
  assert.equal(timers.get(nextId).delay, 1000);
  t.mock.timers.setTime(+localTime(6));
  timers.get(nextId).callback();
  assert.deepEqual(seen, ["dark", "light"]);
  t.mock.timers.setTime(+localTime(18));
  window.dispatchEvent(new Event("focus"));
  t.mock.timers.setTime(+localTime(12));
  document.dispatchEvent(new Event("visibilitychange"));
  t.mock.timers.setTime(+localTime(0));
  window.dispatchEvent(new Event("pageshow"));
  assert.deepEqual(seen, ["dark", "light", "dark", "light", "dark"]);
  assert.equal(timers.size, 1);
  stop();
  assert.equal(timers.size, 0);
  window.dispatchEvent(new Event("focus"));
  window.dispatchEvent(new Event("pageshow"));
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(seen.length, 5);
  assert.equal(timers.size, 0);
});
