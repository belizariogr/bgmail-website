import assert from "node:assert/strict";
import { test } from "node:test";
import { darkMedia, isTheme, toggled } from "../src/lib/theme.ts";

test("the button changes what is shown", () => {
  assert.deepEqual(toggled(undefined, "light"), { choice: "dark" });
  assert.deepEqual(toggled(undefined, "dark"), { choice: "light" });
});

test("back to the system's theme, the page follows the system again", () => {
  assert.deepEqual(toggled("dark", "light"), {});
  assert.deepEqual(toggled("light", "dark"), {});
});

test("a choice the system came to match changes to the other one", () => {
  assert.deepEqual(toggled("dark", "dark"), { choice: "light" });
  assert.deepEqual(toggled("light", "light"), { choice: "dark" });
});

test("the dark pictures follow the choice, then the system", () => {
  assert.equal(darkMedia("dark"), "all");
  assert.equal(darkMedia("light"), "not all");
  assert.equal(darkMedia(undefined), "(prefers-color-scheme: dark)");
});

test("only light and dark are themes", () => {
  assert.ok(isTheme("light") && isTheme("dark"));
  assert.ok(!isTheme(null) && !isTheme("blue"));
});
