import assert from "node:assert/strict";
import test from "node:test";
import { archiveCandidateIds, cascadeThreadIds, excludeOpenTerminals, listArchiveThreads } from "../archive-candidates.js";

const now = Date.UTC(2026, 11, 10);
const cutoff = now - 48 * 60 * 60 * 1000;
function thread(id, extra) {
  return { id, visibility: "visible", archivedAt: null, pinnedAt: null, updatedAt: cutoff - 1,
    status: "idle", runtime: { displayStatus: "idle" }, queuedWork: "none", hasPendingInteraction: false,
    activity: {}, parentThreadId: null, lifecycleOwnerThreadId: null, sourceThreadId: null, ...extra };
}

test("protects the 48 hour boundary, pins and unfinished work", () => {
  const rows = [thread("old"), thread("pending", { status: "pending" }), thread("error", { status: "error" }),
    thread("boundary", { updatedAt: cutoff }), thread("recent", { updatedAt: cutoff + 1 }),
    thread("invalid", { updatedAt: NaN }), thread("pin", { pinnedAt: 1 }),
    thread("working", { status: "stopping" }), thread("runtime", { runtime: { displayStatus: "provisioning" } }),
    thread("queued", { queuedWork: "waiting" }), thread("interaction", { hasPendingInteraction: true }),
    thread("activity", { activity: { activeBackgroundAgentCount: 1 } }),
    thread("archived", { archivedAt: 1 }), thread("hidden", { visibility: "hidden" })];
  assert.deepEqual(archiveCandidateIds(rows, now), ["old", "pending", "error"]);
});

test("follows parent, lifecycle and hidden-source links through archived rows", () => {
  const rows = [thread("safe"), thread("child", { parentThreadId: "safe" }),
    thread("owner"), thread("middle", { lifecycleOwnerThreadId: "owner", archivedAt: 1 }),
    thread("hidden", { parentThreadId: "middle", visibility: "hidden", pinnedAt: 1 }),
    thread("source"), thread("fork", { sourceThreadId: "source", visibility: "hidden", updatedAt: cutoff }),
    thread("visible-source"), thread("visible-fork", { sourceThreadId: "visible-source", pinnedAt: 1 })];
  assert.deepEqual(archiveCandidateIds(rows, now), ["safe", "child", "visible-source"]);
  assert.deepEqual(new Set(cascadeThreadIds(rows, ["owner"])), new Set(["owner", "middle", "hidden"]));
  assert.deepEqual(archiveCandidateIds(rows, now, new Set(["child"])), ["visible-source"]);
});

test("checks every page for candidates and archive relationships", async () => {
  const queries = [];
  const signal = new AbortController().signal;
  const threads = await listArchiveThreads({ async list(query) {
    queries.push(query);
    return query.offset ? [thread("hidden", { visibility: "hidden", parentThreadId: "thread-0", pinnedAt: 1 })]
      : Array.from({ length: 200 }, (_, index) => thread(`thread-${index}`, { updatedAt: index === 0 ? 0 : now }));
  } }, signal);
  assert.deepEqual(queries, [{ offset: 0, limit: 200, includeHidden: true, signal },
    { offset: 200, limit: 200, includeHidden: true, signal }]);
  assert.deepEqual(archiveCandidateIds(threads, now), []);
});

test("checks terminals and propagates read errors", async () => {
  const signal = new AbortController().signal;
  const queries = [];
  const terminals = { async list(query) {
    queries.push(query);
    const status = query.scope.threadId;
    if (status === "failure") throw new Error("terminal read failed");
    return { sessions: status === "none" ? [] : [{ status }] };
  } };
  const ids = ["starting", "running", "disconnected", "exited", "none"];
  assert.deepEqual(await excludeOpenTerminals(ids, terminals, signal), ["exited", "none"]);
  assert.deepEqual(queries, ids.map(threadId => ({ scope: { kind: "thread", threadId }, signal })));
  await assert.rejects(excludeOpenTerminals(["none", "failure"], terminals, signal), /terminal read failed/);
});
