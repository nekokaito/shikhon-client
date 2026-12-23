import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import LoadingSpinner from "./LoadingSpinner";

test("renders a centered spinner with an accessible loading status", () => {
  const markup = renderToStaticMarkup(<LoadingSpinner />);

  assert.match(
    markup,
    /<div role="status" aria-label="Loading" class="grid place-items-center min-h-28">/,
  );
  assert.match(markup, /<svg[^>]*aria-hidden="true"[^>]*>/);
  assert.match(markup, /animate-spin/);
  assert.doesNotMatch(markup, />Loading</);
});

test("centers the spinner within the requested height", () => {
  const markup = renderToStaticMarkup(<LoadingSpinner heightClass="h-10" />);

  assert.match(markup, /class="grid place-items-center h-10"/);
});
