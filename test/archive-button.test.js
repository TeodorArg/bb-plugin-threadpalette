import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { archiveCandidateIds, automationTargetIds, cascadeThreadIds, excludeOpenTerminals, listArchiveThreads } from "../archive-candidates.js";

const source = readFileSync(new URL("../archive-button.js", import.meta.url), "utf8")
  .replace(/^import[\s\S]*?;\n/gm, "")
  .replace("export default function ArchiveButton", "function ArchiveButton");

function setup(sdk, locale = 0) {
  const state = [];
  const archived = [];
  let cursor = 0;
  const hook = initial => {
    const index = cursor++;
    if (!(index in state)) state[index] = initial;
    return [state[index], value => { state[index] = value; }];
  };
  const component = runInNewContext(`${source}; ArchiveButton`, {
    h: (type, props, ...children) => ({ type, props: props ?? {}, children: children.flat(Infinity).filter(Boolean) }),
    Fragment: "fragment", Icon: "icon", AbortController,
    useSdk: () => ({ plugins: { callRpc: async ({ outputSchema }) => outputSchema.parse([]) }, ...sdk }),
    useThreadRequests: () => ({ requestArchive: async ids => archived.push([...ids]) }),
    useState: hook, useRef: value => hook({ current: value })[0], useId: () => "id",
    useEffect() {}, useLayoutEffect() {}, archiveCandidateIds, automationTargetIds, cascadeThreadIds, excludeOpenTerminals, listArchiveThreads,
  });
  return { archived, render() { cursor = 0; return component({ text: (...values) => values[locale] }); } };
}

function nodes(root, predicate) {
  if (!root || typeof root !== "object") return [];
  return [...(predicate(root) ? [root] : []), ...root.children.flatMap(child => nodes(child, predicate))];
}
const button = (root, label) => nodes(root, node => node.type === "button" && node.children.includes(label))[0];
const message = root => nodes(root, node => node.type === "p").map(node => node.children.join(" ")).join(" ");
const tick = () => new Promise(resolve => setImmediate(resolve));
const thread = id => ({ id, visibility: "visible", archivedAt: null, pinnedAt: null, updatedAt: 0,
  status: "idle", runtime: { displayStatus: "idle" }, queuedWork: "none", hasPendingInteraction: false, activity: {} });

test("confirmation rechecks terminals, intersects confirmed IDs, and requires another confirmation", async () => {
  let rows = [thread("a"), thread("b")];
  let open = new Set();
  const ui = setup({ threads: { list: async () => rows }, terminals: { list: async ({ scope }) =>
    ({ sessions: open.has(scope.threadId) ? [{ status: "running" }] : [] }) } });
  button(ui.render(), "Archive old threads").props.onClick();
  await tick();
  assert.match(message(ui.render()), /Threads to archive: 2.*48 hours/);
  rows = [thread("a"), thread("b"), thread("new")];
  open = new Set(["b"]);
  button(ui.render(), "Archive").props.onClick();
  await tick();
  assert.match(message(ui.render()), /Threads to archive: 1.*selection changed/i);
  assert.deepEqual(ui.archived, []);
  button(ui.render(), "Archive").props.onClick();
  await tick();
  assert.deepEqual(ui.archived, [["a"]]);
});

test("a hidden descendant's terminal removes its ancestor on confirmation", async () => {
  const rows = [thread("parent"), { ...thread("hidden"), visibility: "hidden", parentThreadId: "parent" }];
  let running = false;
  const ui = setup({ threads: { list: async () => rows }, terminals: { list: async ({ scope }) =>
    ({ sessions: running && scope.threadId === "hidden" ? [{ status: "running" }] : [] }) } });
  button(ui.render(), "Archive old threads").props.onClick();
  await tick();
  assert.match(message(ui.render()), /Threads to archive: 1/);
  running = true;
  button(ui.render(), "Archive").props.onClick();
  await tick();
  assert.match(message(ui.render()), /No eligible threads.*selection changed/i);
  assert.deepEqual(ui.archived, []);
});

test("an empty selection does not archive, and newly eligible IDs are not added", async () => {
  let rows = [thread("a")];
  let open = new Set();
  const ui = setup({ threads: { list: async () => rows }, terminals: { list: async ({ scope }) =>
    ({ sessions: open.has(scope.threadId) ? [{ status: "running" }] : [] }) } });
  button(ui.render(), "Archive old threads").props.onClick();
  await tick();
  open.add("a");
  button(ui.render(), "Archive").props.onClick();
  await tick();
  assert.match(message(ui.render()), /No eligible threads.*selection changed/i);
  assert.deepEqual(ui.archived, []);
  button(ui.render(), "Close").props.onClick();
  open = new Set();
  rows = [thread("a"), thread("b"), thread("new")];
  button(ui.render(), "Archive old threads").props.onClick();
  await tick();
  rows = [thread("a"), thread("b"), thread("new"), thread("later")];
  button(ui.render(), "Archive").props.onClick();
  await tick();
  assert.deepEqual(ui.archived, [["a", "b", "new"]]);
});

test("terminal failures prevent archive on initial review and confirmation", async () => {
  let fail = true;
  const ui = setup({ threads: { list: async () => [thread("a")] }, terminals: { list: async () => {
    if (fail) throw new Error("unavailable");
    return { sessions: [] };
  } } });
  button(ui.render(), "Archive old threads").props.onClick();
  await tick();
  assert.match(message(ui.render()), /Couldn't check threads/);
  button(ui.render(), "Close").props.onClick();
  fail = false;
  button(ui.render(), "Archive old threads").props.onClick();
  await tick();
  fail = true;
  button(ui.render(), "Archive").props.onClick();
  await tick();
  assert.match(message(ui.render()), /Couldn't check threads/);
  assert.deepEqual(ui.archived, []);
});

test("cancel aborts terminal read and Russian review describes 48 hours", async () => {
  let signal;
  let release;
  const ui = setup({ threads: { list: async () => [thread("a")] }, terminals: { list: async query => {
    signal = query.signal;
    return new Promise(resolve => { release = resolve; });
  } } }, 1);
  button(ui.render(), "В архив").props.onClick();
  await tick();
  button(ui.render(), "Отмена").props.onClick();
  assert.equal(signal.aborted, true);
  release({ sessions: [] });
  await tick();
  assert.equal(nodes(ui.render(), node => node.type === "dialog").length, 0);
  button(ui.render(), "В архив").props.onClick();
  await tick();
  release({ sessions: [] });
  await tick();
  assert.match(message(ui.render()), /больше 48 часов/);
  assert.deepEqual(ui.archived, []);
});
