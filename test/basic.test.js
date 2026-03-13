import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "../src/index.js";

test("greet returns default greeting", () => {
  assert.equal(greet(), "Hello, world!");
});

test("greet returns personalized greeting", () => {
  assert.equal(greet("Yogesh"), "Hello, Yogesh!");
});
