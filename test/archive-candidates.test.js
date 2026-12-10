import assert from "node:assert/strict";
import test from "node:test";
import { archiveCandidateIds, listArchiveThreads } from "../archive-candidates.js";

const now = Date.UTC(2026, 11, 10);
const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;

function thread(id, extra) {
  return {
    id, visibility: "visible", archivedAt: null, pinnedAt: null,
    updatedAt: sevenDaysAgo - 1, status: "idle", runtime: { displayStatus: "idle" },
    queuedWork: "none", hasPendingInteraction: false, activity: {},
    parentThreadId: null, lifecycleOwnerThreadId: null, sourceThreadId: null,
    ...extra,
  };
}

test("archives only old, inactive standalone threads", () => {
  const threads = [
    thread("old"),
    thread("exactly-seven-days", { updatedAt: sevenDaysAgo }),
    thread("recent", { updatedAt: sevenDaysAgo + 1 }),
    thread("pinned", { pinnedAt: sevenDaysAgo }),
    thread("working", { status: "stopping" }),
    thread("provisioning", { runtime: { displayStatus: "provisioning" } }),
    thread("queued", { queuedWork: "waiting" }),
    thread("interaction", { hasPendingInteraction: true }),
    thread("background", { activity: { activeBackgroundAgentCount: 1 } }),
    thread("archived", { archivedAt: sevenDaysAgo }),
    thread("hidden", { visibility: "hidden" }),
    thread("parent"),
    thread("leaf", { parentThreadId: "parent" }),
    thread("owner"),
    thread("dependent", { lifecycleOwnerThreadId: "owner" }),
    thread("source"),
    thread("hidden-fork", { visibility: "hidden", sourceThreadId: "source", archivedAt: sevenDaysAgo }),
    thread("visible-fork", { sourceThreadId: "old" }),
  ];

  assert.deepEqual(archiveCandidateIds(threads, now), ["old", "visible-fork"]);
});

test("checks every page for candidates and archive relationships", async () => {
  const queries = [];
  const signal = new AbortController().signal;
  const threads = await listArchiveThreads({
    async list(query) {
      queries.push(query);
      return query.offset
        ? [thread("leaf", { visibility: "hidden", parentThreadId: "thread-0" }), thread("old on page two")]
        : Array.from({ length: 200 }, (_, index) => thread(`thread-${index}`, { updatedAt: index === 0 ? 0 : now }));
    },
  }, signal);

  assert.deepEqual(queries, [
    { offset: 0, limit: 200, includeHidden: true, signal },
    { offset: 200, limit: 200, includeHidden: true, signal },
  ]);
  assert.deepEqual(archiveCandidateIds(threads, now), ["old on page two"]);
});
