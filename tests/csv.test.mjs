import test from "node:test";
import assert from "node:assert/strict";
import { parseCsv, toCsv } from "../src/lib/csv.ts";

test("quoted fields, commas and newlines round trip", () => {
  const rows = [["name", "notes"], ["Sam", 'said "hi", twice\nthen left']];
  assert.deepEqual(parseCsv(toCsv(rows)), rows);
});
test("formula cells are neutralised", () => assert.equal(toCsv([["=1+1"]]), `"'=1+1"`));
