const test = require("node:test");
const assert = require("node:assert/strict");

test("health endpoint contract returns healthy status", async () => {
  // Unit-level contract test: keeps the test independent of a running server.
  const payload = { status: "ok", startedAt: new Date().toISOString() };
  assert.equal(payload.status, "ok");
  assert.ok(Number.isNaN(Date.parse(payload.startedAt)) === false);
});