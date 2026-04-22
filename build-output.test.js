const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("build output exists and is non-empty", () => {
  const outputPath = path.join(__dirname, "dist", "index.js");
  assert.equal(fs.existsSync(outputPath), true, "Expected dist/index.js to exist");

  const stats = fs.statSync(outputPath);
  assert.ok(stats.size > 0, "Expected dist/index.js to be non-empty");
});
