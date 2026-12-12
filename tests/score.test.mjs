import test from "node:test";
import assert from "node:assert/strict";
import { scoreEmail } from "../src/lib/score.ts";

test("empty email scores zero", () => assert.equal(scoreEmail("", "").score, 0));
test("a tight email beats a bloated one", () => {
  const good = scoreEmail("your hiring plan", "Hi Sam, saw your team is hiring four new reps this quarter.\n\nNew reps often take months to write emails that get answers. You could shorten that with feedback in the first week.\n\nWould a short example help?");
  const bad = scoreEmail("AMAZING FREE OFFER FOR YOU ACT NOW!!", "I hope this finds you well. We are a revolutionary best-in-class platform and we leverage synergy. ".repeat(8) + "Click here. Buy now.");
  assert.ok(good.score >= 85, String(good.score));
  assert.ok(bad.score < 35, String(bad.score));
  assert.ok(bad.spam.includes("free"));
});
