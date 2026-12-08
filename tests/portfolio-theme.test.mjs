import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { parsePreference, readPreference, THEME_KEY } from "../src/theme.ts";

const preferences = [
  ["no saved value", null, "light"],
  ["saved Light", "light", "light"],
  ["saved Dark", "dark", "dark"],
  ["legacy Auto", "auto", "light"],
  ["legacy System", "System", "light"],
  ["invalid data", "invalid", "light"],
  ["empty data", "", "light"],
  ["unavailable storage", undefined, "light"],
];

for (const [label, saved, expected] of preferences) {
  test(`theme startup and runtime agree for ${label}`, t => {
    const writes = [];
    const storage = {
      getItem(key) {
        assert.equal(key, THEME_KEY);
        if (saved === undefined) throw new Error("Storage unavailable");
        return saved;
      },
      setItem: (...args) => writes.push(args),
    };
    globalThis.window = { localStorage: storage };
    t.after(() => { delete globalThis.window; });
    assert.equal(readPreference(), expected);
    if (saved !== undefined) assert.equal(parsePreference(saved), expected);

    for (const path of ["index.html", "public/404.html"]) {
      const html = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
      const startup = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
        .map(match => match[1]).find(script => script.includes(THEME_KEY));
      const root = { dataset: {} };
      const meta = {};
      writes.length = 0;
      runInNewContext(startup, {
        document: { documentElement: root, querySelector: () => meta },
        localStorage: storage,
      });
      assert.equal(root.dataset.theme, expected, path);
      assert.equal(meta.content, expected === "dark" ? "#000000" : "#FFFFFF", path);
      const migrate = typeof saved === "string" && saved !== expected;
      assert.deepEqual(writes, migrate ? [[THEME_KEY, "light"]] : [], path);

      // A browser may permit reads and prohibit writes, including migration.
      runInNewContext(startup, {
        document: { documentElement: root, querySelector: () => meta },
        localStorage: { ...storage, setItem() { throw new Error("Storage is read-only"); } },
      });
      assert.equal(root.dataset.theme, expected, path);
    }
  });
}
