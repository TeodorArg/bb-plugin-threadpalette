const PAGE_SIZE = 200;
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
const inactiveStatuses = new Set(["pending", "idle", "error"]);

export async function listArchiveThreads(threads, signal) {
  const byId = new Map();
  for (let offset = 0; ; offset += PAGE_SIZE) {
    // Archived and hidden rows can still be reached by BB's archive cascade.
    const page = await threads.list({ includeHidden: true, limit: PAGE_SIZE, offset, signal });
    for (const thread of page) byId.set(thread.id, thread);
    if (page.length < PAGE_SIZE) return [...byId.values()];
  }
}

export function archiveCandidateIds(threads, now = Date.now()) {
  const treeIds = new Set();
  for (const thread of threads) {
    // BB also follows lifecycle owners and hidden source links when archiving.
    const parentIds = [thread.parentThreadId, thread.lifecycleOwnerThreadId];
    if (thread.visibility === "hidden") parentIds.push(thread.sourceThreadId);
    for (const parentId of parentIds) {
      if (!parentId) continue;
      treeIds.add(parentId);
      treeIds.add(thread.id);
    }
  }
  return threads.filter(thread =>
    thread.visibility === "visible"
    && thread.archivedAt === null
    && thread.pinnedAt === null
    && Number.isFinite(thread.updatedAt)
    && thread.updatedAt < now - SEVEN_DAYS
    && inactiveStatuses.has(thread.status)
    && inactiveStatuses.has(thread.runtime.displayStatus)
    && thread.queuedWork === "none"
    && !thread.hasPendingInteraction
    && !Object.values(thread.activity).some(count => count > 0)
    && !treeIds.has(thread.id)
  ).map(thread => thread.id);
}
