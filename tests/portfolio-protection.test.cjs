const test = require("node:test");
const assert = require("node:assert/strict");
const protection = require("../portfolio-protection.js");

test("accepts supported static source images within the upload limit", () => {
  assert.equal(protection.validateSourceFile({ type: "image/jpeg", size: 1024 }), true);
  assert.equal(protection.validateSourceFile({ type: "image/png", size: 25 * 1024 * 1024 }), true);
  assert.equal(protection.validateSourceFile({ type: "image/webp", size: 1024 }), true);
});

test("rejects animated or unsupported formats and oversized files", () => {
  assert.throws(() => protection.validateSourceFile({ type: "image/gif", size: 100 }), /JPG, PNG or WEBP/);
  assert.throws(() => protection.validateSourceFile({ type: "image/svg+xml", size: 100 }), /JPG, PNG or WEBP/);
  assert.throws(() => protection.validateSourceFile({ type: "image/jpeg", size: 25 * 1024 * 1024 + 1 }), /25 MB/);
});

test("builds a visible studio watermark with a stable preview identifier", () => {
  assert.equal(protection.watermarkLabel("AB12CD"), "KATANA STUDIO · AB12CD");
  assert.match(protection.watermarkLabel(""), /^KATANA STUDIO/);
});
