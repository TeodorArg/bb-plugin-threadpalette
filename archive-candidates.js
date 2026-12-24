const PAGE_SIZE = 200;
const TWO_DAYS = 2 * 24 * 60 * 60 * 1000;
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

function parents(thread) {
  return [thread.parentThreadId, thread.lifecycleOwnerThreadId,
    thread.visibility === "hidden" ? thread.sourceThreadId : null].filter(Boolean);
}

function safe(thread, now) {
  return thread.pinnedAt === null
    && Number.isFinite(thread.updatedAt)
    && thread.updatedAt < now - TWO_DAYS
    && inactiveStatuses.has(thread.status)
    && inactiveStatuses.has(thread.runtime.displayStatus)
    && thread.queuedWork === "none"
    && !thread.hasPendingInteraction
    && !Object.values(thread.activity).some(count => count > 0);
}

export function archiveCandidateIds(threads, now = Date.now(), blocked = new Set()) {
  const byId = new Map(threads.map(thread => [thread.id, thread]));
  const pending = threads.filter(thread => !safe(thread, now) || blocked.has(thread.id)).map(thread => thread.id);
  const unsafe = new Set(pending);
  while (pending.length) {
    for (const parent of parents(byId.get(pending.pop()))) {
      if (byId.has(parent) && !unsafe.has(parent)) {
        unsafe.add(parent);
        pending.push(parent);
      }
    }
  }
  return threads.filter(thread => thread.visibility === "visible" && thread.archivedAt === null
    && !unsafe.has(thread.id)).map(thread => thread.id);
}

export function cascadeThreadIds(threads, roots) {
  const children = new Map();
  for (const thread of threads) for (const parent of parents(thread)) {
    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push(thread.id);
  }
  const seen = new Set();
  const pending = [...roots];
  while (pending.length) {
    const id = pending.pop();
    if (seen.has(id)) continue;
    seen.add(id);
    pending.push(...(children.get(id) ?? []));
  }
  return [...seen];
}

// A target-scoped lookup includes automations in every project, including
// damaged rows whose enabled state is unavailable. Preserve those targets too.
const automationListSchema = {
  parse(value) {
    if (!Array.isArray(value) || value.some(row => !row || typeof row !== "object"
      || (!row.problem && typeof row.enabled !== "boolean"))) {
      throw new Error("Invalid automation list");
    }
    return value;
  },
};

export async function automationTargetIds(ids, plugins, signal) {
  const protectedIds = new Set();
  for (const threadId of ids) {
    if (signal.aborted) return protectedIds;
    const rows = await plugins.callRpc({
      pluginId: "automations", method: "automations_list", input: { targetThreadId: threadId },
      outputSchema: automationListSchema, signal,
    });
    if (rows.some(row => row.problem || row.enabled)) protectedIds.add(threadId);
  }
  return protectedIds;
}

export async function excludeOpenTerminals(ids, terminals, signal) {
  const eligible = [];
  for (const threadId of ids) {
    if (signal.aborted) return [];
    const { sessions } = await terminals.list({ scope: { kind: "thread", threadId }, signal });
    if (!sessions.some(session => ["starting", "running", "disconnected"].includes(session.status))) {
      eligible.push(threadId);
    }
  }
  return eligible;
}
