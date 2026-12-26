import test from "node:test";
import assert from "node:assert/strict";
import { reconcileRecords } from "../src/forensics/reconciliation.js";

test("reports missing, extra, duplicate, malformed and changed records separately", () => {
  const result = reconcileRecords(
    [{ id: "a", value: 1 }, { id: "b", value: 2 }, { id: "c", value: 3 }, { id: "dup" }, { id: "dup" }, null],
    [{ id: "a", value: 1 }, { id: "b", value: 99 }, { id: "x", value: 8 }, { id: "dup" }, { id: "dup" }, { value: 4 }]
  );
  assert.deepEqual(result.missingFromParser, ["c"]);
  assert.deepEqual(result.extraInParser, ["x"]);
  assert.deepEqual(result.sourceDuplicateIds, ["dup"]);
  assert.deepEqual(result.parsedDuplicateIds, ["dup"]);
  assert.deepEqual(result.sourceMalformedIndexes, [5]);
  assert.deepEqual(result.parsedMalformedIndexes, [5]);
  assert.equal(result.fieldDifferences.length, 1);
  assert.equal(result.fieldDifferences[0]?.id, "b");
});

test("object key ordering does not create a false field difference", () => {
  const result = reconcileRecords([{ id: "a", nested: { x: 1, y: 2 } }], [{ nested: { y: 2, x: 1 }, id: "a" }]);
  assert.deepEqual(result.fieldDifferences, []);
});

test("duplicate identifiers are excluded from comparison rather than silently selecting a winner", () => {
  const result = reconcileRecords([{ id: "a", value: 1 }, { id: "a", value: 2 }], [{ id: "a", value: 2 }]);
  assert.deepEqual(result.sourceDuplicateIds, ["a"]);
  assert.deepEqual(result.missingFromParser, []);
  assert.deepEqual(result.fieldDifferences, []);
});

test("rejects an empty identifier field name", () => {
  assert.throws(() => reconcileRecords([], [], "  "), /non-empty/);
});

test("distinguishes non-finite numeric values from null during reconciliation", () => {
  const result = reconcileRecords(
    [{ id: "nan", value: Number.NaN }, { id: "positive-infinity", value: Number.POSITIVE_INFINITY }, { id: "negative-infinity", value: Number.NEGATIVE_INFINITY }],
    [{ id: "nan", value: null }, { id: "positive-infinity", value: null }, { id: "negative-infinity", value: null }]
  );
  assert.deepEqual(result.fieldDifferences.map(({ id }) => id), ["nan", "negative-infinity", "positive-infinity"]);
});

test("compares Date values by instant instead of treating all Date objects as empty objects", () => {
  const result = reconcileRecords(
    [
      { id: "same-instant", capturedAt: new Date("2026-12-17T08:00:00.000Z") },
      { id: "different-instant", capturedAt: new Date("2026-12-17T08:00:00.000Z") },
      { id: "invalid-date", capturedAt: new Date(Number.NaN) }
    ],
    [
      { id: "same-instant", capturedAt: new Date("2026-12-17T08:00:00.000Z") },
      { id: "different-instant", capturedAt: new Date("2026-12-17T09:00:00.000Z") },
      { id: "invalid-date", capturedAt: null }
    ]
  );
  assert.deepEqual(result.fieldDifferences.map(({ id }) => id), ["different-instant", "invalid-date"]);
});


test("reconciliation is deterministic and does not mutate source or parser records", () => {
  const source = [
    { id: "z", value: { nested: [3, 2, 1] } },
    { id: "a", value: "source-a" },
    { id: "m", value: "source-m" }
  ];
  const parsed = [
    { id: "m", value: "parsed-m" },
    { id: "a", value: "parsed-a" },
    { id: "extra-z", value: true },
    { id: "extra-b", value: true }
  ];
  const sourceBefore = structuredClone(source);
  const parsedBefore = structuredClone(parsed);

  const first = reconcileRecords(source, parsed);
  const second = reconcileRecords(source, parsed);

  assert.deepEqual(first, second);
  assert.deepEqual(first.missingFromParser, ["z"]);
  assert.deepEqual(first.extraInParser, ["extra-b", "extra-z"]);
  assert.deepEqual(first.fieldDifferences.map(({ id }) => id), ["a", "m"]);
  assert.deepEqual(source, sourceBefore);
  assert.deepEqual(parsed, parsedBefore);
});
