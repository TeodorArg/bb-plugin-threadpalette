import assert from "node:assert/strict";
import test from "node:test";
import { archiveCandidateIds, excludeOpenTerminals, listArchiveThreads } from "../archive-candidates.js";

const now = Date.UTC(2026, 11, 10);
const threeDaysAgo = now - 3 * 24 * 60 * 60 * 1000;

function thread(id, extra) {
  return {
    id, visibility: "visible", archivedAt: null, pinnedAt: null,
    updatedAt: threeDaysAgo - 1, status: "idle", runtime: { displayStatus: "idle" },
    queuedWork: "none", hasPendingInteraction: false, activity: {},
    parentThreadId: null, lifecycleOwnerThreadId: null, sourceThreadId: null,
    ...extra,
  };
}

test("archives only old, inactive standalone threads", () => {
  const threads = [
    thread("old"),
    thread("pending", { status: "pending", runtime: { displayStatus: "error" } }),
    thread("error", { status: "error", runtime: { displayStatus: "pending" } }),
    thread("exactly-three-days", { updatedAt: threeDaysAgo }),
    thread("recent", { updatedAt: threeDaysAgo + 1 }),
    thread("invalid", { updatedAt: NaN }),
    thread("pinned", { pinnedAt: threeDaysAgo }),
    thread("working", { status: "stopping" }),
    thread("provisioning", { runtime: { displayStatus: "provisioning" } }),
    thread("queued", { queuedWork: "waiting" }),
    thread("interaction", { hasPendingInteraction: true }),
    thread("background", { activity: { activeBackgroundAgentCount: 1 } }),
    thread("archived", { archivedAt: threeDaysAgo }),
    thread("hidden", { visibility: "hidden" }),
    thread("parent"),
    thread("leaf", { parentThreadId: "parent" }),
    thread("owner"),
    thread("dependent", { lifecycleOwnerThreadId: "owner" }),
    thread("source"),
    thread("hidden-fork", { visibility: "hidden", sourceThreadId: "source", archivedAt: threeDaysAgo }),
    thread("visible-fork", { sourceThreadId: "old" }),
  ];

  assert.deepEqual(archiveCandidateIds(threads, now), ["old", "pending", "error", "visible-fork"]);
});

test("checks every page for candidates and archive relationships", async () => {
  const queries = [];
  const signal = new AbortController().signal;
  const threads = await listArchiveThreads({
    async list(query) {
      queries.push(query);
      return query.offset
        ? [thread("leaf", { visibility: "hidden", parentThreadId: "thread-0" }),
          thread("dependent", { archivedAt: 1, lifecycleOwnerThreadId: "thread-1" }),
          thread("fork", { visibility: "hidden", sourceThreadId: "thread-2" }), thread("old on page two")]
        : Array.from({ length: 200 }, (_, index) => thread(`thread-${index}`, { updatedAt: index < 3 ? 0 : now }));
    },
  }, signal);

  assert.deepEqual(queries, [
    { offset: 0, limit: 200, includeHidden: true, signal },
    { offset: 200, limit: 200, includeHidden: true, signal },
  ]);
  assert.deepEqual(archiveCandidateIds(threads, now), ["old on page two"]);
});

test("checks each candidate's own terminals and propagates read errors", async () => {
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
