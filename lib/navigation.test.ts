import assert from "node:assert/strict";
import { test } from "node:test";

import { hasPreviousPage } from "./navigation";

test("allows going back when the browser reports a previous page", () => {
  assert.equal(
    hasPreviousPage({ navigation: { canGoBack: true }, history: { length: 2 } }),
    true,
  );
});

test("does not count forward entries as previous pages", () => {
  assert.equal(
    hasPreviousPage({ navigation: { canGoBack: false }, history: { length: 2 } }),
    false,
  );
});

test("uses history length in browsers without the Navigation API", () => {
  assert.equal(hasPreviousPage({ history: { length: 1 } }), false);
  assert.equal(hasPreviousPage({ history: { length: 2 } }), true);
});
