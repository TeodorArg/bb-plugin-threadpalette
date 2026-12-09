import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { workerScript } from "../web-push-worker.js";
import webPush from "web-push";
import { registerWebPush, webPushMigrations } from "../web-push-server.js";

test("thread completion parses the built-in level response before sending to Apple", async t => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  for (const sql of webPushMigrations) db.exec(sql);

  const thread = { id: "thr_example", projectId: "proj_example", title: "Example", visibility: "visible" };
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
  let language;
  const settings = { async get() { return { language }; } };
  registerWebPush(bb, db, settings);
  await handlers["webPush.subscribe"]({
    endpoint: "https://web.push.apple.com/example",
    keys: { p256dh: webPush.generateVAPIDKeys().publicKey, auth: randomBytes(16).toString("base64url") },
  });

  const send = t.mock.method(webPush, "sendNotification", async () => ({ statusCode: 201 }));
  await onIdle({ thread });
  assert.equal(send.mock.callCount(), 1);
  assert.deepEqual(JSON.parse(send.mock.calls[0].arguments[1]), {
    title: thread.title, threadId: thread.id, projectId: thread.projectId, heading: "Turn finished",
  });

  let push;
  let click;
  const showNotification = t.mock.fn();
  const openWindow = t.mock.fn(async () => {});
  runInNewContext(workerScript, { URL, self: {
    location: { origin: "https://bb.example" },
    registration: { showNotification },
    clients: { openWindow },
    addEventListener(type, handler) {
      if (type === "push") push = handler;
      if (type === "notificationclick") click = handler;
    },
  } });
  // Queued messages can lack a project ID or heading. Personal threads use the same route.
  for (const projectId of [undefined, "proj_personal", "../../unrelated"]) {
    push({ data: { json: () => ({ title: thread.title, threadId: thread.id, projectId }) }, waitUntil() {} });
    const [heading, options] = showNotification.mock.calls.at(-1).arguments;
    assert.equal(heading, "Turn finished");
    assert.equal(options.navigate, "https://bb.example/threads/thr_example");
  }
  for (const name of [thread.title, "First task", thread.id]) {
    const notice = JSON.parse(send.mock.calls.at(-1).arguments[1]);
    push({ data: { json: () => notice }, waitUntil() {} });
    const [heading, options] = showNotification.mock.calls.at(-1).arguments;
    assert.equal(heading, "Turn finished");
    assert.equal(options.body, name);
    assert.equal(options.data.threadId, thread.id);
    assert.equal(options.navigate, "https://bb.example/projects/proj_example/threads/thr_example");
    if (name === thread.id) break;
    thread.titleFallback = thread.title ? "First task" : null;
    thread.title = null;
    await onIdle({ thread });
  }

  language = "ru";
  thread.title = "Проверка";
  await onIdle({ thread });
  const russian = JSON.parse(send.mock.calls.at(-1).arguments[1]);
  push({ data: { json: () => russian }, waitUntil() {} });
  const [heading, options] = showNotification.mock.calls.at(-1).arguments;
  assert.equal(heading, "Работа в треде завершена");
  assert.equal(options.body, thread.title);
  assert.equal(options.data.threadId, thread.id);

  // Older versions still dispatch the click event.
  click({ notification: { close() {}, data: options.data }, waitUntil() {} });
  const unsafeId = "https://elsewhere.example";
  push({ data: { json: () => ({ threadId: unsafeId }) }, waitUntil() {} });
  assert.equal(showNotification.mock.calls.at(-1).arguments[1].navigate, undefined);
  click({ notification: { close() {}, data: { threadId: unsafeId } }, waitUntil() {} });
  assert.deepEqual(openWindow.mock.calls.map(call => call.arguments[0]), [options.navigate]);

  levels[thread.id].ancestorCap = { level: "muted", threadId: "thr_parent" };
  await onIdle({ thread });
  assert.equal(send.mock.callCount(), 4);

  levels = null;
  await assert.rejects(onIdle({ thread }), /Invalid thread notification levels/);
  assert.equal(send.mock.callCount(), 4);
});
