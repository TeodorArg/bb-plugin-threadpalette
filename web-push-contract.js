import { schema } from "./appearance-contract.js";

export const workerPath = "/api/v1/plugins/threadpalette/http/push-worker.js";

const isRecord = value => !!value && typeof value === "object" && !Array.isArray(value);

export function isMainThread(thread) {
  return thread?.visibility === "visible" && !thread.archivedAt && !thread.deletedAt
    && thread.parentThreadId === null && thread.lifecycleOwnerThreadId === null;
}

export async function isOwnerTurn(sdk, threadId) {
  let beforeSeq;
  for (;;) {
    const rows = await sdk.threads.events.list({ threadId, types: ["client/turn/requested"], order: "desc", limit: 100, ...(beforeSeq === undefined ? {} : { beforeSeq }) });
    if (!Array.isArray(rows) || rows.length === 0) return false;
    for (const row of rows) {
      const request = row.data;
      const target = request?.target;
      if (target?.kind === "steer" || (target?.kind === "auto" && target.expectedTurnId != null)) continue;
      if (target?.kind !== "new-turn" && target?.kind !== "thread-start" && !(target?.kind === "auto" && target.expectedTurnId === null)) return false;
      return request.initiator === "user" && request.senderThreadId === null && !request.originPluginId;
    }
    if (rows.length < 100 || rows.at(-1).seq == null || rows.at(-1).seq === beforeSeq) return false;
    beforeSeq = rows.at(-1).seq;
  }
}

function isAppleEndpoint(value) {
  if (typeof value !== "string" || value.length > 4096) return false;
  try {
    const url = new URL(value);
    return url.href === value && url.protocol === "https:"
      && url.hostname.endsWith(".push.apple.com") && url.pathname.length > 1
      && !url.port && !url.username && !url.password && !url.hash;
  } catch {
    return false;
  }
}

function isEncodedKey(value, size, firstByte) {
  if (typeof value !== "string" || value.length !== Math.ceil(size * 4 / 3)
      || !/^[A-Za-z0-9_-]+$/.test(value)) return false;
  const bytes = atob(value.replace(/-/g, "+").replace(/_/g, "/"));
  return bytes.length === size && (firstByte === undefined || bytes.charCodeAt(0) === firstByte)
    && btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") === value;
}

const success = schema(value => value === true, "Expected confirmation.");

export const webPushContract = {
  "webPush.publicKey": {
    input: schema(value => isRecord(value) && !Object.keys(value).length, "Expected an empty object."),
    output: schema(value => isEncodedKey(value, 65, 4), "Invalid public key."),
  },
  "webPush.subscribe": {
    input: schema(value => isRecord(value) && isAppleEndpoint(value.endpoint) && isRecord(value.keys)
      && isEncodedKey(value.keys.p256dh, 65, 4) && isEncodedKey(value.keys.auth, 16),
    "Invalid Apple push subscription."),
    output: success,
  },
  "webPush.unsubscribe": {
    input: schema(value => isRecord(value) && isAppleEndpoint(value.endpoint), "Invalid Apple push endpoint."),
    output: success,
  },
};
