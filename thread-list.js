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
import { useText } from "./language.js";
import { useAppearances } from "./appearance-store.js";
import { createElement as h, useState } from "react";

function ThreadRow({ text, thread, projectName, activeThreadId, shortcutTarget, onNavigate, showDetails }) {
  const { hasUnsubmittedDraft } = useSidebarThreadDraft(thread.id);
  const rowStatus = useSidebarThreadRowStatus(thread.id);
  const status = resolveStatus({ thread, hiddenThreads: [], hasUnsubmittedDraft, rowStatus });
  const { splitProps } = useThreadSplit(thread.id);
  const active = thread.id === activeThreadId;
  const details = showDetails && [thread.providerId, thread.environment?.branchName].filter(Boolean).join(" · ");

  function menuTrigger(props) {
    return h("button", { ...props, type: "button", className: [props.className, "threadpalette-thread-menu"].filter(Boolean).join(" "), "aria-label": text("Thread actions", "Действия с тредом") }, "⋯");
  }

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
      h("span", { className: "threadpalette-thread-label" },
        h("span", { className: "threadpalette-thread-title" }, h(ThreadTitle, { threadId: thread.id })),
        details && h("small", { className: "threadpalette-thread-details", title: details }, details)),
      projectName && h("small", { className: "threadpalette-thread-project" }, projectName)),
      h(ThreadMenu, { thread, trigger: menuTrigger })));
}

function ProjectHeading({ text, project, open, toggle, newThread, appearance, ready, edit }) {
  const editLabel = text("Edit appearance for " + project.name, `Изменить оформление проекта «${project.name}»`);
  const newThreadLabel = text("New thread in " + project.name, `Новый тред в проекте «${project.name}»`);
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
      type: "button", className: "threadpalette-project-action threadpalette-project-new", "aria-label": newThreadLabel,
      title: newThreadLabel, onClick: newThread,
    }, h(Icon, { name: "Plus", "aria-hidden": true })));
}

export default function ThreadList({ activeThreadId, onNavigate }) {
  const text = useText();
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
        return h(ThreadRow, { key: thread.id, text, thread, activeThreadId, onNavigate, shortcutTarget: true, showDetails: settings?.showThreadDetails });
      });
      ownRows = grouped ? h("div", { key: "general" },
        h("button", {
          type: "button", className: "threadpalette-project-toggle threadpalette-general-toggle", "aria-expanded": generalOpen,
          onClick: () => setCollapsedGeneral(generalOpen ? project.id : null),
        }, h(Icon, { name: "ChevronRight", className: "threadpalette-chevron", "aria-hidden": true }), text("General Threads", "Общие треды")),
        generalOpen && h("div", { className: "threadpalette-project-contents" }, rows)) : rows;
    }
    const children = open && grouped && Array.from(childIds, id => projectsById.get(id)).sort(activeProjectsFirst).map(projectRow);
    const below = grouped && appearance.generalThreadsPosition === "below";
    return h("div", { key: project.id, className: "threadpalette-project", "data-sidebar-project-id": project.id },
      h(ProjectHeading, {
        text, appearance, ready: appearances.ready, edit: () => setEditingId(project.id),
        project, open, toggle: () => toggleProject(project.id, open),
        newThread: () => { navigate.toCompose({ projectId: project.id, focusPrompt: true }); onNavigate(); },
      }),
      open && h("div", { className: "threadpalette-project-contents" },
        !below && ownRows,
        children,
        below && ownRows,
        !own.length && !grouped && status === "ready" && h("div", { className: "threadpalette-general-label" }, text("No threads yet", "Тредов пока нет"))));
  }

  return h("div", { className: "threadpalette-thread-list" },
    h("section", { "aria-label": text("Projects", "Проекты") },
      h("h2", { className: "threadpalette-section-title" }, text("Projects", "Проекты")),
      appearances.error && h("div", { role: "alert" }, text("Couldn't sync project appearance. ", "Не удалось синхронизировать оформление проектов. "),
        h("button", { type: "button", onClick: appearances.retry }, text("Retry", "Повторить"))),
      visibleProjects.sort(activeProjectsFirst).map(projectRow)),
    h("section", { "aria-label": text("All threads", "Все треды") },
      h("h2", { className: "threadpalette-section-title" },
        h("button", {
          type: "button", className: "threadpalette-project-toggle", "aria-expanded": allThreadsOpen,
          onClick: () => setAllThreadsOpen(open => !open),
        }, h(Icon, { name: "ChevronRight", className: "threadpalette-chevron", "aria-hidden": true }), text("All threads", "Все треды"))),
      allThreadsOpen && visibleThreads.map(thread => h(ThreadRow, {
        key: thread.id, text, thread, activeThreadId, onNavigate, showDetails: settings?.showThreadDetails,
        shortcutTarget: !treeThreadIds.has(thread.id),
        projectName: projectsById.get(thread.projectId)?.name ?? text("No project", "Без проекта"),
      })),
      allThreadsOpen && !visibleThreads.length && h("div", { className: "threadpalette-general-label" },
        status === "ready" ? text("No threads yet", "Тредов пока нет") : status === "loading" ? text("Loading…", "Загрузка…") : text("Couldn't load threads.", "Не удалось загрузить треды."))),
    editing && h(AppearanceEditor, {
      project: editing, initial: appearances.values[editingId],
      showGeneralThreadsPosition: editingId === parent?.id && childIds.size > 0,
      onSave: settings => appearances.save({ projectId: editingId, settings }),
      onClose: () => setEditingId(null),
    }));
}
