import { test } from "node:test";
import assert from "node:assert/strict";
import { friendlyAuthError } from "../lib/auth-errors.ts";
import { PRODUCTS, PRODUCT_LIST, isProductSlug, formatProductPrice } from "../app/lib/product-catalog.ts";

test("auth errors are translated and never leak raw provider messages", () => {
  assert.equal(
    friendlyAuthError(new Error("Invalid login credentials"), "fallback"),
    "Email/username atau password salah.",
  );
  assert.equal(
    friendlyAuthError(new Error("some internal provider detail"), "fallback"),
    "fallback",
  );
  assert.equal(friendlyAuthError(null, "fallback"), "fallback");
});

test("only ready products are orderable; Signature stays draft", () => {
  assert.equal(PRODUCTS.signature.draft, true);
  for (const product of PRODUCT_LIST) {
    if (!product.draft) {
      assert.equal(product.mode, "buy");
      assert.ok(product.price > 0);
      assert.ok(product.minimum >= 1);
    }
  }
});

test("product slug guard rejects unknown and inherited keys", () => {
  assert.equal(isProductSlug("noir"), true);
  assert.equal(isProductSlug("blanc"), true);
  assert.equal(isProductSlug("signature"), true);
  assert.equal(isProductSlug("constructor"), false);
  assert.equal(isProductSlug(""), false);
});

test("prices format as Indonesian rupiah", () => {
  assert.equal(formatProductPrice(50000), "Rp50.000");
  assert.equal(formatProductPrice(60000), "Rp60.000");
});
