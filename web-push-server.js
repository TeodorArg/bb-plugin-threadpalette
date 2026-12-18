import { ECDH } from "node:crypto";
import webPush from "web-push";
import { isMainThread, isOwnerTurn, webPushContract } from "./web-push-contract.js";
import { workerScript } from "./web-push-worker.js";

export const webPushMigrations = [
  "CREATE TABLE ios_push_keys (id INTEGER PRIMARY KEY CHECK (id = 1), public_key TEXT NOT NULL, private_key TEXT NOT NULL)",
  "CREATE TABLE ios_push_subscriptions (endpoint TEXT PRIMARY KEY, p256dh TEXT NOT NULL, auth TEXT NOT NULL)",
];

const levels = ["all", "input-only", "muted"];
// Outgoing BB SDK calls expect a parser, unlike the Standard Schema used for incoming RPCs.
const threadLevels = {
  parse(rows) {
    if (!rows || typeof rows !== "object" || Array.isArray(rows)
        || !Object.values(rows).every(row => row && (row.own === "inherit" || levels.includes(row.own))
          && (row.ancestorCap === null || levels.includes(row.ancestorCap?.level)))) {
      throw new Error("Invalid thread notification levels.");
    }
    return rows;
  },
};

async function shouldNotify(bb, thread, needsInput = false) {
  const pluginId = "push-notifications";
  const [{ values }, rows] = await Promise.all([
    bb.sdk.plugins.getSettings({ pluginId }),
    bb.sdk.plugins.callRpc({ pluginId, method: "threadNotifications.keyed",
      input: { keys: [thread.id] }, outputSchema: threadLevels }),
  ]);
  const row = rows[thread.id];
  const allowed = level => level === "all" || (needsInput && level === "input-only");
  if (!values.webEnabled || !row || (row.ancestorCap && !allowed(row.ancestorCap.level))) return false;
  return allowed(row.own !== "inherit" ? row.own : values.defaultLevel);
}

export function registerWebPush(bb, db, settings) {
  const storedKeys = db.prepare("SELECT public_key AS publicKey, private_key AS privateKey FROM ios_push_keys WHERE id = 1");
  const saveKeys = db.prepare("INSERT OR IGNORE INTO ios_push_keys VALUES (1, ?, ?)");
  const save = db.prepare(`INSERT INTO ios_push_subscriptions VALUES (?, ?, ?)
    ON CONFLICT(endpoint) DO UPDATE SET p256dh = excluded.p256dh, auth = excluded.auth`);
  const remove = db.prepare("DELETE FROM ios_push_subscriptions WHERE endpoint = ?");
  const expire = db.prepare("DELETE FROM ios_push_subscriptions WHERE endpoint = ? AND p256dh = ? AND auth = ?");
  const all = db.prepare("SELECT endpoint, p256dh, auth FROM ios_push_subscriptions");

  function getKeys() {
    const existing = storedKeys.get();
    if (existing) return existing;
    const keys = webPush.generateVAPIDKeys();
    saveKeys.run(keys.publicKey, keys.privateKey);
    return storedKeys.get();
  }

  bb.http.route("GET", "/push-worker.js", () => new Response(workerScript, {
    headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-cache" },
  }));
  bb.rpc.register(webPushContract, {
    "webPush.publicKey": () => getKeys().publicKey,
    async "webPush.subscribe"({ endpoint, keys }) {
      // Validate the actual P-256 point before accepting a durable subscription.
      try { ECDH.convertKey(Buffer.from(keys.p256dh, "base64url"), "prime256v1"); }
      catch {
        const { language } = await settings.get();
        throw new Error(language === "ru" ? "Недействительный открытый ключ подписки." : "Invalid subscription public key.");
      }
      save.run(endpoint, keys.p256dh, keys.auth);
      return true;
    },
    "webPush.unsubscribe"({ endpoint }) {
      remove.run(endpoint);
      return true;
    },
  });

  async function notify(thread, kind) {
    if (!isMainThread(thread)) return;
    const devices = all.all();
    if (kind !== "start" && !devices.length) return;
    if (!await isOwnerTurn(bb.sdk, thread.id)) return;
    if (!await shouldNotify(bb, thread, kind === "input")) return;
    const { language } = await settings.get();
    const heading = kind === "start" ? (language === "ru" ? "Работа в треде началась" : "Turn started")
      : kind === "input" ? (language === "ru" ? "Нужен ответ" : "Input needed")
        : (language === "ru" ? "Работа в треде завершена" : "Turn finished");
    const notice = {
      title: (thread.title?.trim() || thread.titleFallback?.trim() || thread.id).slice(0, 100),
      threadId: thread.id,
      projectId: thread.projectId,
      heading,
    };
    if (kind === "start") bb.realtime.publish("thread-start", notice);
    if (!devices.length) return;
    const payload = JSON.stringify(notice);
    const vapidDetails = { ...getKeys(), subject: "https://github.com/TeodorArg/bb-plugin-threadpalette" };
    await Promise.all(devices.map(async ({ endpoint, p256dh, auth }) => {
      try {
        await webPush.sendNotification({ endpoint, keys: { p256dh, auth } }, payload, {
          vapidDetails, TTL: 3600, timeout: 10000,
        });
        bb.log.info("Apple accepted an iPhone thread notification.");
      } catch (error) {
        if (error.statusCode === 404 || error.statusCode === 410) expire.run(endpoint, p256dh, auth);
        const status = Number.isInteger(error.statusCode) ? "HTTP " + error.statusCode : "network or request error";
        bb.log.warn("iPhone push failed (" + status + ").");
      }
    }));
  }
  bb.events.on("thread.active", ({ thread }) => notify(thread, "start"));
  bb.events.on("thread.idle", ({ thread }) => notify(thread, "finish"));
  bb.events.on("interaction.pending", ({ thread }) => notify(thread, "input"));
}
