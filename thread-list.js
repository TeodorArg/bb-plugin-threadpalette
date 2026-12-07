import {
  experimental_Icon as Icon,
  experimental_ThreadActionsContextMenu as ThreadContextMenu,
  experimental_ThreadActionsMenu as ThreadMenu,
  experimental_ThreadStatusGlyph as StatusGlyph,
  experimental_resolveThreadStatus as resolveStatus,
  experimental_useSidebarThreads as useSidebarThreads,
  experimental_useSidebarThreadSplit as useThreadSplit,
  ThreadTitle,
  useBbNavigate,
  useSettings,
  useSidebarThreadDraft,
  useSidebarThreadRowStatus,
} from "@get-bb/plugin-sdk/app";
import AppearanceEditor, { ProjectIcon } from "./appearance-editor.js";
import { useAppearances } from "./appearance-store.js";
import { createElement as h, useState } from "react";

function menuTrigger(props) {
  return h("button", { ...props, type: "button", className: "threadpalette-thread-menu", "aria-label": "Thread actions" }, "⋯");
}

function ThreadRow({ thread, projectName, activeThreadId, shortcutTarget, onNavigate }) {
  const { hasUnsubmittedDraft } = useSidebarThreadDraft(thread.id);
  const rowStatus = useSidebarThreadRowStatus(thread.id);
  const status = resolveStatus({ thread, hiddenThreads: [], hasUnsubmittedDraft, rowStatus });
  const { splitProps } = useThreadSplit(thread.id);
  const active = thread.id === activeThreadId;

  return h(ThreadContextMenu, { thread },
    h("div", { className: "threadpalette-thread-row", "data-threadpalette-unread": thread.isUnread && !active, "data-threadpalette-active": active },
      h("a", {
        ...splitProps,
        href: thread.href,
        className: "threadpalette-thread-link",
        "data-sidebar-thread-id": thread.id,
        "data-sidebar-thread-shortcut-target": shortcutTarget ? "" : undefined,
        "aria-current": active ? "page" : undefined,
        title: thread.displayTitle,
        onClick: onNavigate,
      },
      h(StatusGlyph, { indicator: status.indicator, rowStatus: status.rowStatus }),
      h("span", { className: "threadpalette-thread-title" }, h(ThreadTitle, { threadId: thread.id })),
      projectName && h("small", { className: "threadpalette-thread-project" }, projectName)),
      h(ThreadMenu, { thread, trigger: menuTrigger })));
}

function ProjectHeading({ project, open, toggle, newThread, appearance, ready, edit }) {
  const editLabel = "Edit appearance for " + project.name;
  return h("div", { className: "threadpalette-project-heading" },
    h("button", {
      type: "button", className: "threadpalette-project-toggle", "aria-expanded": open, onClick: toggle,
    },
    h(Icon, { name: "ChevronRight", className: "threadpalette-chevron", "aria-hidden": true }),
    h("span", {
      className: "threadpalette-project-icon",
      style: { color: appearance.emoji ? undefined : appearance.iconColor }, "aria-hidden": true,
    }, appearance.emoji || h(ProjectIcon, { name: appearance.icon || "Folder" })),
    h("span", {
      className: "threadpalette-project-name", title: project.name,
      style: { color: appearance.nameColor, fontWeight: appearance.bold ? 800 : 400 },
    }, project.name)),
    h("button", {
      type: "button", className: "threadpalette-project-action threadpalette-project-edit", title: editLabel, "aria-label": editLabel,
      "aria-haspopup": "dialog", disabled: !ready, onClick: edit,
    }, h(Icon, { name: "Edit", "aria-hidden": true })),
    h("button", {
      type: "button", className: "threadpalette-project-action threadpalette-project-new", "aria-label": "New thread in " + project.name,
      title: "New thread in " + project.name, onClick: newThread,
    }, h(Icon, { name: "Plus", "aria-hidden": true })));
}

export default function ThreadList({ activeThreadId, onNavigate }) {
  const { projects, threads, status } = useSidebarThreads();
  const { values: settings } = useSettings();
  const navigate = useBbNavigate();
  const appearances = useAppearances(projects);
  const [editingId, setEditingId] = useState(null);
  const [projectOverrides, setProjectOverrides] = useState(() => new Map());
  const [allThreadsOpen, setAllThreadsOpen] = useState(true);
  const [collapsedGeneral, setCollapsedGeneral] = useState(null);
  const projectsById = new Map(projects.map(project => [project.id, project]));
  const editing = projectsById.get(editingId);
  const parent = projectsById.get(settings?.parentProject);
  const childIds = new Set();
  if (parent && !parent.isPersonal && typeof settings.childProjects === "string") {
    for (const id of settings.childProjects.split(/[\s,]+/)) {
      const child = projectsById.get(id);
      if (child && !child.isPersonal && id !== parent.id) childIds.add(id);
    }
  }
  const visibleProjects = projects.filter(project => !project.isPersonal && !childIds.has(project.id));

  const visibleThreads = threads.filter(thread => !thread.isArchived && !thread.isHidden)
    .sort((a, b) => Number(b.status === "active") - Number(a.status === "active")
      || b.createdAt - a.createdAt || a.id.localeCompare(b.id));
  const projectThreads = new Map();
  const activeProjects = new Set();
  for (const thread of visibleThreads) {
    if (thread.status === "active") activeProjects.add(thread.projectId);
    if (!projectThreads.has(thread.projectId)) projectThreads.set(thread.projectId, []);
    projectThreads.get(thread.projectId).push(thread);
  }

  if (parent && [...childIds].some(id => activeProjects.has(id))) activeProjects.add(parent.id);

  function activeProjectsFirst(a, b) {
    return Number(activeProjects.has(b.id)) - Number(activeProjects.has(a.id));
  }

  function toggleProject(id, open) {
    setProjectOverrides(current => new Map(current).set(id, !open));
  }

  // BB's keyboard navigation should visit each thread once across both lists.
  const treeThreadIds = new Set();
  function projectRow(project) {
    const open = projectOverrides.get(project.id) ?? activeProjects.has(project.id);
    const own = projectThreads.get(project.id) ?? [];
    const grouped = project.id === parent?.id && childIds.size > 0;
    const appearance = appearances.values[project.id] ?? {};
    const generalOpen = collapsedGeneral !== project.id;
    let ownRows;
    if (open && own.length) {
      const rows = (!grouped || generalOpen) && own.map(thread => {
        treeThreadIds.add(thread.id);
        return h(ThreadRow, { key: thread.id, thread, activeThreadId, onNavigate, shortcutTarget: true });
      });
      ownRows = grouped ? h("div", { key: "general" },
        h("button", {
          type: "button", className: "threadpalette-project-toggle threadpalette-general-toggle", "aria-expanded": generalOpen,
          onClick: () => setCollapsedGeneral(generalOpen ? project.id : null),
        }, h(Icon, { name: "ChevronRight", className: "threadpalette-chevron", "aria-hidden": true }), "General Threads"),
        generalOpen && h("div", { className: "threadpalette-project-contents" }, rows)) : rows;
    }
    const children = open && grouped && Array.from(childIds, id => projectsById.get(id)).sort(activeProjectsFirst).map(projectRow);
    const below = grouped && appearance.generalThreadsPosition === "below";
    return h("div", { key: project.id, className: "threadpalette-project", "data-sidebar-project-id": project.id },
      h(ProjectHeading, {
        appearance, ready: appearances.ready, edit: () => setEditingId(project.id),
        project, open, toggle: () => toggleProject(project.id, open),
        newThread: () => { navigate.toCompose({ projectId: project.id, focusPrompt: true }); onNavigate(); },
      }),
      open && h("div", { className: "threadpalette-project-contents" },
        !below && ownRows,
        children,
        below && ownRows,
        !own.length && !grouped && status === "ready" && h("div", { className: "threadpalette-general-label" }, "No threads yet")));
  }

  return h("div", { className: "threadpalette-thread-list" },
    h("section", { "aria-label": "Projects" },
      h("h2", { className: "threadpalette-section-title" }, "Projects"),
      appearances.error && h("div", { role: "alert" }, "Couldn't sync project appearance. ",
        h("button", { type: "button", onClick: appearances.retry }, "Retry")),
      visibleProjects.sort(activeProjectsFirst).map(projectRow)),
    h("section", { "aria-label": "All threads" },
      h("h2", { className: "threadpalette-section-title" },
        h("button", {
          type: "button", className: "threadpalette-project-toggle", "aria-expanded": allThreadsOpen,
          onClick: () => setAllThreadsOpen(open => !open),
        }, h(Icon, { name: "ChevronRight", className: "threadpalette-chevron", "aria-hidden": true }), "All threads")),
      allThreadsOpen && visibleThreads.map(thread => h(ThreadRow, {
        key: thread.id, thread, activeThreadId, onNavigate,
        shortcutTarget: !treeThreadIds.has(thread.id),
        projectName: projectsById.get(thread.projectId)?.name ?? "No project",
      })),
      allThreadsOpen && !visibleThreads.length && h("div", { className: "threadpalette-general-label" },
        status === "ready" ? "No threads yet" : status === "loading" ? "Loading…" : "Couldn't load threads.")),
    editing && h(AppearanceEditor, {
      project: editing, initial: appearances.values[editingId],
      showGeneralThreadsPosition: editingId === parent?.id && childIds.size > 0,
      onSave: settings => appearances.save({ projectId: editingId, settings }),
      onClose: () => setEditingId(null),
    }));
}
