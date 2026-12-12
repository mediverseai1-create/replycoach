import test from "node:test";
import assert from "node:assert/strict";
import { originFor } from "../src/lib/origin.ts";

const h = (o) => new Headers(o);
test("a real configured address wins", () => assert.equal(originFor("https://a.com/", h({ host: "evil.test" })), "https://a.com"));
test("localhost setting on a live host uses the live host", () => assert.equal(originFor("http://localhost:3000", h({ host: "x.hostingersite.com" })), "https://x.hostingersite.com"));
test("forwarded host is preferred over the internal one", () => assert.equal(originFor("", h({ host: "localhost:3000", "x-forwarded-host": "a.com" })), "https://a.com"));
test("local development stays on http", () => assert.equal(originFor("http://localhost:3000", h({ host: "localhost:3001" })), "http://localhost:3001"));
