import assert from "node:assert/strict";
import { test } from "node:test";
import { slugify } from "../src/slugify.js";

test("lowercases words", () => {
  assert.equal(slugify("Hello"), "hello");
});

test("joins words with single hyphens and drops punctuation", () => {
  assert.equal(slugify("  Hello, World!  Again "), "hello-world-again");
});
