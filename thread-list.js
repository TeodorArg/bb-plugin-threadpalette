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
  useSidebarThreadDraft,
  useSidebarThreadRowStatus,
} from "@get-bb/plugin-sdk/app";
import AppearanceEditor, { iconChoices, isProjectEmoji, ProjectIcon } from "./appearance-editor.js";
import { createElement as h, useEffect, useState } from "react";

function menuTrigger(props) {
  return h("button", { ...props, type: "button", className: "threadpalette-thread-menu", "aria-label": "Действия с тредом" }, "⋯");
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

const appearanceKey = id => "threadpalette.project-appearance." + id;

function readAppearance(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (!saved || typeof saved !== "object") return {};
    const settings = {};
    if (iconChoices.has(saved.icon)) settings.icon = saved.icon;
    if (typeof saved.emoji === "string" && isProjectEmoji(saved.emoji)) settings.emoji = saved.emoji;
    for (const field of ["iconColor", "nameColor"]) {
      if (typeof saved[field] === "string" && /^#[0-9a-f]{6}$/i.test(saved[field])) settings[field] = saved[field];
    }
    if (saved.bold === true) settings.bold = true;
    return settings;
  } catch {
    return {};
  }
}

function ProjectHeading({ project, open, toggle, newThread }) {
  const key = appearanceKey(project.id);
  const [appearance, setAppearance] = useState(() => readAppearance(key));
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    const refresh = event => {
      if (event.key === key || event.key === null) setAppearance(readAppearance(key));
    };
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [key]);

  function save(settings) {
    if (Object.keys(settings).length) localStorage.setItem(key, JSON.stringify(settings));
    else localStorage.removeItem(key);
    setAppearance(settings);
    setEditing(false);
  }

  const editLabel = "Оформление проекта " + project.name;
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
      style: { color: appearance.nameColor, fontWeight: appearance.bold ? 700 : undefined },
    }, project.name)),
    h("button", {
      type: "button", className: "threadpalette-project-action threadpalette-project-edit", title: editLabel, "aria-label": editLabel,
      "aria-haspopup": "dialog", onClick: () => setEditing(true),
    }, h(Icon, { name: "Edit", "aria-hidden": true })),
    h("button", {
      type: "button", className: "threadpalette-project-action threadpalette-project-new", "aria-label": "Новый тред в " + project.name,
      title: "Новый тред в " + project.name, onClick: newThread,
    }, h(Icon, { name: "Plus", "aria-hidden": true })),
    editing && h(AppearanceEditor, { project, initial: appearance, onSave: save, onClose: () => setEditing(false) }));
}

export default function ThreadList({ activeThreadId, onNavigate }) {
  const { projects, threads, status } = useSidebarThreads();
  const navigate = useBbNavigate();
  const [expanded, setExpanded] = useState(() => new Set());
  const projectsById = new Map(projects.map(project => [project.id, project]));
  const visibleProjects = projects.filter(project => !project.isPersonal);

  const visibleThreads = threads.filter(thread => !thread.isArchived && !thread.isHidden)
    .sort((a, b) => b.createdAt - a.createdAt || a.id.localeCompare(b.id));
  const projectThreads = new Map();
  for (const thread of visibleThreads) {
    if (!projectThreads.has(thread.projectId)) projectThreads.set(thread.projectId, []);
    projectThreads.get(thread.projectId).push(thread);
  }

  function toggleProject(id) {
    setExpanded(current => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  // BB's keyboard navigation should visit each thread once across both lists.
  const treeThreadIds = new Set();
  function projectRow(project) {
    const open = expanded.has(project.id);
    const own = projectThreads.get(project.id) ?? [];
    return h("div", { key: project.id, className: "threadpalette-project", "data-sidebar-project-id": project.id },
      h(ProjectHeading, {
        project, open, toggle: () => toggleProject(project.id),
        newThread: () => { navigate.toCompose({ projectId: project.id, focusPrompt: true }); onNavigate(); },
      }),
      open && h("div", { className: "threadpalette-project-contents" },
        own.map(thread => {
          treeThreadIds.add(thread.id);
          return h(ThreadRow, { key: thread.id, thread, activeThreadId, onNavigate, shortcutTarget: true });
        }),
        !own.length && status === "ready" && h("div", { className: "threadpalette-general-label" }, "Пока нет тредов")));
  }

  return h("div", { className: "threadpalette-thread-list" },
    h("section", { "aria-label": "Projects" },
      h("h2", { className: "threadpalette-section-title" }, "Projects"),
      visibleProjects.map(projectRow)),
    h("section", { "aria-label": "Все треды" },
      h("h2", { className: "threadpalette-section-title" }, "Все треды"),
      visibleThreads.map(thread => h(ThreadRow, {
        key: thread.id, thread, activeThreadId, onNavigate,
        shortcutTarget: !treeThreadIds.has(thread.id),
        projectName: projectsById.get(thread.projectId)?.name ?? "Без проекта",
      })),
      !visibleThreads.length && h("div", { className: "threadpalette-general-label" },
        status === "ready" ? "Пока нет тредов" : status === "loading" ? "Загрузка…" : "Не удалось загрузить треды")));
}
