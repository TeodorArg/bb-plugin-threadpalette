import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import webPush from "web-push";
import { registerWebPush, webPushMigrations } from "../web-push-server.js";

test("thread completion parses the built-in level response before sending to Apple", async t => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  for (const sql of webPushMigrations) db.exec(sql);

  const thread = { id: "thr_example", title: "Example", visibility: "visible" };
  let onIdle;
  let handlers;
  let levels = { [thread.id]: { own: "inherit", ancestorCap: null } };
  const bb = {
    events: { on(event, handler) { assert.equal(event, "thread.idle"); onIdle = handler; } },
    http: { route() {} },
    rpc: { register(contract, methods) { handlers = methods; } },
    log: { info() {}, warn() {} },
    sdk: { plugins: {
      async getSettings() { return { values: { webEnabled: true, defaultLevel: "all" } }; },
      async callRpc({ pluginId, method, input, outputSchema }) {
        assert.equal(pluginId, "push-notifications");
        assert.equal(method, "threadNotifications.keyed");
        assert.deepEqual(input.keys, [thread.id]);
        // The installed BB SDK calls parse on the outgoing RPC's JSON result.
        return outputSchema.parse(levels);
      },
    } },
  };
  registerWebPush(bb, db);
  handlers["webPush.subscribe"]({
    endpoint: "https://web.push.apple.com/example",
    keys: { p256dh: webPush.generateVAPIDKeys().publicKey, auth: randomBytes(16).toString("base64url") },
  });

  const send = t.mock.method(webPush, "sendNotification", async () => ({ statusCode: 201 }));
  await onIdle({ thread });
  assert.equal(send.mock.callCount(), 1);
  assert.deepEqual(JSON.parse(send.mock.calls[0].arguments[1]), { title: thread.title, threadId: thread.id });

  levels[thread.id].ancestorCap = { level: "muted", threadId: "thr_parent" };
  await onIdle({ thread });
  assert.equal(send.mock.callCount(), 1);

  levels = null;
  await assert.rejects(onIdle({ thread }), /Invalid thread notification levels/);
  assert.equal(send.mock.callCount(), 1);
});
