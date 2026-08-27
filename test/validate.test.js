// Lightweight tests for form validation logic — no framework required.
const assert = require("assert");
const { validateField, LISTINGS } = require("../js/data.js");

let passed = 0;
function test(desc, fn) {
  fn();
  passed++;
  console.log("  ok - " + desc);
}

console.log("validateField");
test("accepts a valid name", () => assert.strictEqual(validateField("name", "Thomas"), ""));
test("rejects a too-short name", () => assert.ok(validateField("name", "T") !== ""));
test("rejects an empty name", () => assert.ok(validateField("name", "   ") !== ""));
test("accepts a valid email", () => assert.strictEqual(validateField("email", "a@b.com"), ""));
test("rejects an invalid email", () => assert.ok(validateField("email", "not-an-email") !== ""));
test("accepts a sufficiently long message", () =>
  assert.strictEqual(validateField("message", "I'd like to view a home."), ""));
test("rejects a too-short message", () => assert.ok(validateField("message", "hi") !== ""));
test("ignores unknown fields", () => assert.strictEqual(validateField("phone", ""), ""));

console.log("data");
test("ships at least 3 listings", () => assert.ok(LISTINGS.length >= 3));
test("every listing has price, title and location", () =>
  LISTINGS.forEach((l) => {
    assert.ok(l.price && l.title && l.location, "listing missing required field");
  }));

console.log("\n" + passed + " tests passed");
