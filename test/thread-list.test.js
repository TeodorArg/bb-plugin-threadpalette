import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

// Render the sidebar with its host hooks stubbed; the SDK and React are supplied by BB.
const source = readFileSync(new URL("../thread-list.js", import.meta.url), "utf8")
  .replace(/^import[\s\S]*?;\n/gm, "")
  .replace("export default function ThreadList", "function ThreadList");

function sidebar(threads, paged = false, pinScope = threads, fixture = {}) {
  const state = [];
  let cursor;
  const hook = initial => {
    const index = cursor++;
    if (!(index in state)) state[index] = typeof initial === "function" ? initial() : initial;
    return [state[index], next => { state[index] = typeof next === "function" ? next(state[index]) : next; }];
  };
  const render = runInNewContext(`${source}; ThreadList`, {
    h: (type, props, ...children) => typeof type === "function"
      ? type({ ...props, children }) : { type, props: props ?? {}, children: children.flat(Infinity).filter(Boolean) },
    Fragment: "fragment", Icon: "icon", ThreadContextMenu: "context-menu", ThreadMenu: "menu",
    StatusGlyph: "status", ThreadTitle: "title", ArchiveButton: "archive", AppearanceEditor: "editor",
    ProjectIcon: "project-icon", LoadRemainingPages: "load-pages",
    ProjectThreadPage: ({ projectId, report }) => {
      report(projectId, fixture.projectPages?.[projectId] ?? { threads: [], status: "ready" });
      return null;
    },
    useState: hook, useRef: value => hook(() => ({ current: value }))[0],
    useCallback: callback => callback, useLayoutEffect() {},
    useText: () => (english => english), useSettings: () => ({ values: fixture.settings ?? {} }),
    useAppearances: () => ({ values: {}, ready: true }), useBbNavigate: () => ({}),
    useSidebarThreads: options => {
      fixture.queries?.push(options);
      return { projects: fixture.projects ?? [],
        threads: options?.experimental_paginateActive === true ? pinScope : threads,
        status: "ready", experimental_activeProjectIds: fixture.activeProjectIds ?? [] };
    },
    useSidebarThreadDraft: () => ({}), useSidebarThreadRowStatus: () => ({}),
    resolveStatus: () => ({}), useThreadSplit: () => ({ splitProps: {} }),
    flatPageOptions: () => ({}), INITIAL_THREAD_ROWS: 10,
  });
  return () => {
    cursor = 0;
    return render({ experimental_pagedThreads: paged });
  };
}

function nodes(root, predicate) {
  if (!root || typeof root !== "object") return [];
  return [...(predicate(root) ? [root] : []), ...root.children.flatMap(child => nodes(child, predicate))];
}

const allThreads = root => nodes(root, node => node.type === "section" && node.props["aria-label"] === "All threads")[0];
const ids = root => nodes(root, node => node.type === "a").map(node => node.props["data-sidebar-thread-id"]);
const thread = (id, createdAt, extra) => ({ id, createdAt, status: "idle", href: `/threads/${id}`, ...extra });

test("All threads prioritizes pinned entries before the ten-row limit and restores unpinned entries", () => {
  const threads = Array.from({ length: 12 }, (_, index) => thread(`thread-${index}`, 100 - index));
  threads[0].status = "active";
  threads.push(thread("hidden-pin", 200, { isPinned: true, isHidden: true }));
  threads.push(thread("archived-pin", 201, { isPinned: true, isArchived: true }));
  const render = sidebar(threads);
  assert.deepEqual(ids(allThreads(render())), threads.slice(0, 10).map(thread => thread.id));
  threads[11].isPinned = true;
  let all = allThreads(render());
  const pinned = nodes(all, node => node.props.className === "threadpalette-pinned-group")[0];
  assert.deepEqual(ids(pinned), ["thread-11"]);
  assert.equal(nodes(pinned, node => node.type === "button")[0].children.at(-1), "Pinned threads");
  assert.equal(nodes(pinned, node => node.props["aria-label"] === "Pinned thread").length, 1);
  assert.equal(nodes(pinned, node => node.props["data-threadpalette-pinned"] === true).length, 1);
  assert.deepEqual(ids(all), ["thread-11", ...threads.slice(0, 9).map(thread => thread.id)]);
  const showMore = nodes(all, node => node.type === "button" && node.children.includes("Show more..."))[0];
  assert.ok(showMore);
  const ownerDocument = { activeElement: null };
  showMore.props.onClick({ currentTarget: { ownerDocument } });
  all = allThreads(render());
  assert.deepEqual(ids(all), ["thread-11", ...threads.slice(0, 11).map(thread => thread.id)]);
  threads[11].isPinned = false;
  all = allThreads(render());
  assert.deepEqual(ids(all), threads.slice(0, 12).map(thread => thread.id));
  assert.equal(nodes(all, node => node.props.className === "threadpalette-pinned-group").length, 0);
  assert.equal(nodes(all, node => node.props["aria-label"] === "Pinned thread").length, 0);
  const toggle = () => nodes(allThreads(render()), node => node.type === "button" && node.children.includes("All threads"))[0];
  toggle().props.onClick();
  assert.deepEqual(ids(allThreads(render())), []);
  toggle().props.onClick();
  assert.deepEqual(ids(allThreads(render())), threads.slice(0, 10).map(thread => thread.id));
});

// The paged host owns activity/date ordering. Only the pin partition changes here.
test("paged All threads preserves host order within each pin group", () => {
  const threads = [thread("ordinary-first", 1), thread("pin-first", 2, { isPinned: true }),
    thread("ordinary-second", 4), thread("pin-second", 3, { isPinned: true })];
  const render = sidebar(threads, true);
  assert.deepEqual(ids(allThreads(render())), ["pin-first", "pin-second", "ordinary-first", "ordinary-second"]);
  assert.deepEqual(threads.map(thread => thread.id), ["ordinary-first", "pin-first", "ordinary-second", "pin-second"]);
  threads[1].isPinned = false;
  assert.deepEqual(ids(allThreads(render())), ["pin-second", "ordinary-first", "pin-first", "ordinary-second"]);
});

test("paged All threads includes a compact-scope pin outside the first flat page without duplicates", () => {
  const threads = Array.from({ length: 10 }, (_, index) => thread(`page-${index}`, 100 - index));
  threads[2].isPinned = true;
  const oldPin = thread("old-pin", 1, { isPinned: true });
  const pinScope = [oldPin, threads[2], thread("ordinary-tree", 200)];
  const render = sidebar(threads, true, pinScope);
  const shown = ids(allThreads(render()));
  assert.ok(shown.indexOf("old-pin") >= 0);
  assert.ok(shown.indexOf("old-pin") < shown.indexOf("page-0"));
  assert.equal(new Set(shown).size, shown.length);
  assert.equal(shown.filter(id => id === "page-2").length, 1);
  assert.ok(!shown.includes("ordinary-tree"));
  oldPin.isPinned = false;
  assert.ok(!ids(allThreads(render())).includes("old-pin"));
  // An inactive compact query must not introduce rows into the legacy full-list path.
  oldPin.isPinned = true;
  assert.ok(!ids(allThreads(sidebar(threads, false, pinScope)())).includes("old-pin"));
});

const project = (root, id) => nodes(root, node => node.props["data-sidebar-project-id"] === id)[0];
function button(root, label) {
  const found = nodes(root, node => node.type === "button" && node.children.includes(label))[0];
  assert.ok(found, `Missing ${label} button`);
  return found;
}
const pinGroup = (root, id) => nodes(root, node => node.props.className === "threadpalette-pinned-group" && ids(node).includes(id))[0];

test("collapsing pins frees the visible row budget and preserves the pin toggle", () => {
  const threads = Array.from({ length: 12 }, (_, index) => thread(`ordinary-${index}`, 100 - index));
  threads.push(thread("pin", 1, { isPinned: true }));
  const render = sidebar(threads);
  assert.equal(ids(allThreads(render())).length, 10);
  button(allThreads(render()), "Pinned threads").props.onClick();
  let all = allThreads(render());
  assert.deepEqual(ids(all), threads.slice(0, 10).map(thread => thread.id));
  assert.equal(button(all, "Pinned threads").props["aria-expanded"], false);
  button(all, "Pinned threads").props.onClick();
  all = allThreads(render());
  assert.deepEqual(ids(all), ["pin", ...threads.slice(0, 9).map(thread => thread.id)]);
});

test("project, subproject, General Threads and All threads have independent pin groups and shortcut owners", () => {
  const projects = ["parent", "child", "other"].map(id => ({ id, name: id }));
  const threads = projects.flatMap(({ id }) => [
    thread(`${id}-ordinary`, 100, { projectId: id, status: "active" }),
    thread(`${id}-pin`, 1, { projectId: id, isPinned: true, isUnread: true }),
  ]);
  const render = sidebar(threads, false, threads, { projects, settings: { parentProject: "parent", childProjects: "child" } });
  let root = render();
  assert.deepEqual(ids(pinGroup(project(root, "parent"), "parent-pin")), ["parent-pin"]);
  assert.deepEqual(ids(pinGroup(project(root, "child"), "child-pin")), ["child-pin"]);
  assert.deepEqual(ids(pinGroup(project(root, "other"), "other-pin")), ["other-pin"]);
  assert.ok(button(project(root, "parent"), "General Threads"));
  button(project(root, "child"), "Pinned threads").props.onClick();
  root = render();
  assert.deepEqual(ids(project(root, "child")), ["child-ordinary"]);
  assert.ok(ids(project(root, "other")).includes("other-pin"));
  assert.ok(ids(allThreads(root)).includes("child-pin"));
  const allChildPin = nodes(allThreads(root), node => node.type === "a" && node.props["data-sidebar-thread-id"] === "child-pin")[0];
  assert.equal(allChildPin.props["data-sidebar-thread-shortcut-target"], "");
  const shortcuts = nodes(root, node => node.type === "a" && node.props["data-sidebar-thread-shortcut-target"] !== undefined)
    .map(node => node.props["data-sidebar-thread-id"]);
  assert.equal(new Set(shortcuts).size, shortcuts.length);
  assert.deepEqual(new Set(shortcuts), new Set(threads.map(thread => thread.id)));
  button(allThreads(root), "Pinned threads").props.onClick();
  root = render();
  assert.ok(ids(project(root, "parent")).includes("parent-pin"));
  assert.ok(ids(project(root, "other")).includes("other-pin"));
  assert.ok(!ids(allThreads(root)).some(id => id.endsWith("-pin")));
});

test("paged project scopes merge only their pins and keep the compact query enabled with All threads closed", () => {
  const projects = ["parent", "child", "other"].map(id => ({ id, name: id }));
  const ordinary = thread("parent-page", 100, { projectId: "parent" });
  const pins = projects.map(({ id }) => thread(`${id}-pin`, 1, { projectId: id, isPinned: true }));
  const queries = [];
  const render = sidebar([ordinary], true, pins, { projects, activeProjectIds: ["parent", "child", "other"],
    settings: { parentProject: "parent", childProjects: "child" }, queries,
    projectPages: { parent: { threads: [ordinary], status: "ready" } } });
  render();
  let root = render();
  assert.deepEqual(ids(pinGroup(project(root, "parent"), "parent-pin")), ["parent-pin"]);
  assert.deepEqual(ids(project(root, "child")), ["child-pin"]);
  assert.deepEqual(ids(project(root, "other")), ["other-pin"]);
  button(allThreads(root), "All threads").props.onClick();
  queries.length = 0;
  root = render();
  assert.deepEqual(ids(allThreads(root)), []);
  assert.ok(queries.find(query => query?.experimental_paginateActive === true)?.experimental_enabled);
  assert.deepEqual(ids(project(root, "child")), ["child-pin"]);
  pins[1].isPinned = false;
  root = render();
  assert.deepEqual(ids(project(root, "child")), []);
});
