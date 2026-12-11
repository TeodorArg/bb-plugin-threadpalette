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
import ArchiveButton from "./archive-button.js";
import { useText } from "./language.js";
import { useAppearances } from "./appearance-store.js";
import { flatPageOptions, INITIAL_THREAD_ROWS, LoadRemainingPages, ProjectThreadPage } from "./sidebar-pages.js";
import { createElement as h, Fragment, useCallback, useLayoutEffect, useRef, useState } from "react";

const EMPTY_THREADS = [];

function ThreadRow({ text, thread, projectName, activeThreadId, shortcutTarget, onNavigate, showDetails, rowRef }) {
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
    h("div", { ref: rowRef, className: "threadpalette-thread-row", "data-threadpalette-unread": thread.isUnread && !active, "data-threadpalette-active": active, "data-threadpalette-pinned": thread.isPinned },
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
      thread.isPinned && h("span", { className: "threadpalette-pin-marker", role: "img", "aria-label": text("Pinned thread", "Закреплённый тред"), title: text("Pinned thread", "Закреплённый тред") },
        h(Icon, { name: "Pin", "aria-hidden": true })),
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

export default function ThreadList({ activeThreadId, onNavigate, experimental_pagedThreads: paged }) {
  const text = useText();
  const [allThreadsOpen, setAllThreadsOpen] = useState(true);
  const {
    projects, threads, status,
    experimental_page: allThreadsPage,
    experimental_activeProjectIds: activeProjectIds,
  } = useSidebarThreads(paged ? flatPageOptions(allThreadsOpen) : undefined);
  const { values: settings } = useSettings();
  const navigate = useBbNavigate();
  const appearances = useAppearances(projects);
  const [editingId, setEditingId] = useState(null);
  const [projectOverrides, setProjectOverrides] = useState(() => new Map());
  const [collapsedGeneral, setCollapsedGeneral] = useState(null);
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());
  const [collapsedPinnedGroups, setCollapsedPinnedGroups] = useState(() => new Set());
  const [projectPages, setProjectPages] = useState(() => new Map());
  const reportProjectPage = useCallback((projectId, page) => {
    setProjectPages(current => {
      if (page) return new Map(current).set(projectId, page);
      if (!current.has(projectId)) return current;
      const next = new Map(current);
      next.delete(projectId);
      return next;
    });
  }, []);
  const focusAfterExpansion = useRef(null);
  useLayoutEffect(() => {
    if (!expandedGroups.has(focusAfterExpansion.current?.groupId)) focusAfterExpansion.current = null;
  }, [expandedGroups]);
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

  const visibleThreads = paged ? threads : threads.filter(thread => !thread.isArchived && !thread.isHidden)
    .sort((a, b) => Number(b.status === "active") - Number(a.status === "active")
      || b.createdAt - a.createdAt || a.id.localeCompare(b.id));
  const projectThreads = new Map();
  const activeProjects = new Set(activeProjectIds);
  if (!paged) {
    for (const thread of visibleThreads) {
      if (thread.status === "active") activeProjects.add(thread.projectId);
      if (!projectThreads.has(thread.projectId)) projectThreads.set(thread.projectId, []);
      projectThreads.get(thread.projectId).push(thread);
    }
  }

  if (parent && [...childIds].some(id => activeProjects.has(id))) activeProjects.add(parent.id);

  const projectPinsNeeded = visibleProjects.some(project => {
    if (!(projectOverrides.get(project.id) ?? activeProjects.has(project.id))) return false;
    if (project.id !== parent?.id || !childIds.size || collapsedGeneral !== project.id) return true;
    return [...childIds].some(id => projectOverrides.get(id) ?? activeProjects.has(id));
  });
  const { threads: pinnedThreads, status: pinnedStatus } = useSidebarThreads({
    experimental_paginateActive: true,
    experimental_enabled: Boolean(paged && (allThreadsOpen || projectPinsNeeded)),
    limit: 1,
  });

  function withPinnedThreads(threads, projectId) {
    const byId = new Map(threads.map(thread => [thread.id, thread]));
    if (paged) {
      for (const thread of pinnedThreads) {
        if (thread.isPinned && !thread.isHidden && !thread.isArchived
          && (projectId === undefined || thread.projectId === projectId)) byId.set(thread.id, thread);
      }
    }
    return [...byId.values()].sort((a, b) => Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned)));
  }

  function activeProjectsFirst(a, b) {
    return Number(activeProjects.has(b.id)) - Number(activeProjects.has(a.id));
  }

  function toggleProject(id, open) {
    setProjectOverrides(current => new Map(current).set(id, !open));
  }

  const openExpandedGroups = new Set();
  function threadRows(groupId, threads, renderRow, page) {
    const expanded = expandedGroups.has(groupId);
    if (expanded) openExpandedGroups.add(groupId);
    const pinnedOpen = !collapsedPinnedGroups.has(groupId);
    const hasPinned = threads.some(thread => thread.isPinned);
    const visible = pinnedOpen ? threads : threads.filter(thread => !thread.isPinned);
    const shown = expanded ? visible : visible.slice(0, INITIAL_THREAD_ROWS);
    const pageFailed = expanded && page?.isFetchNextPageError;
    const loadingMore = expanded && !pageFailed && Boolean(page?.hasNextPage || page?.isFetchingNextPage);
    const needButton = (!expanded && (visible.length > INITIAL_THREAD_ROWS || page?.hasNextPage))
      || pageFailed || (loadingMore && shown.length <= INITIAL_THREAD_ROWS);
    const focusIndex = loadingMore || pageFailed ? INITIAL_THREAD_ROWS : Math.min(INITIAL_THREAD_ROWS, shown.length - 1);
    function focusRow(row) {
      const focus = focusAfterExpansion.current;
      if (!row || focus?.groupId !== groupId) return;
      const active = focus.trigger.ownerDocument.activeElement;
      if (active === focus.trigger || (!focus.trigger.isConnected && active === row.ownerDocument.body)) {
        row.querySelector(".threadpalette-thread-link")?.focus();
      }
      focusAfterExpansion.current = null;
    }
    const rows = shown.map((thread, index) => renderRow(thread, expanded && index === focusIndex ? focusRow : undefined));
    const pinnedCount = shown.filter(thread => thread.isPinned).length;
    return h(Fragment, null,
      paged && pinnedStatus !== "ready" && h("div", {
        className: "threadpalette-general-label", role: pinnedStatus === "error" ? "alert" : "status",
      }, pinnedStatus === "error"
        ? text("Couldn't load pinned threads.", "Не удалось загрузить закреплённые треды.")
        : text("Loading pinned threads…", "Загружаем закреплённые треды…")),
      (shown.length > 0 || hasPinned) && h("div", { className: "threadpalette-thread-rows" },
      hasPinned && h("div", { className: "threadpalette-pinned-group" },
        h("h3", { className: "threadpalette-pinned-heading" },
          h("button", {
            type: "button", className: "threadpalette-project-toggle threadpalette-general-toggle", "aria-expanded": pinnedOpen,
            onClick: () => setCollapsedPinnedGroups(current => {
              const next = new Set(current);
              if (pinnedOpen) next.add(groupId); else next.delete(groupId);
              return next;
            }),
          }, h(Icon, { name: "ChevronRight", className: "threadpalette-chevron", "aria-hidden": true }),
          h(Icon, { name: "Pin", "aria-hidden": true }), text("Pinned threads", "Закреплённые треды"))),
        pinnedOpen && h("div", { className: "threadpalette-project-contents" },
          h("div", { className: "threadpalette-thread-rows" }, rows.slice(0, pinnedCount)))),
      rows.slice(pinnedCount)),
      expanded && page && h(LoadRemainingPages, { page, threads }),
      needButton && h("button", {
        type: "button", className: "threadpalette-project-toggle threadpalette-show-more",
        "aria-disabled": loadingMore || undefined,
        onClick: ({ currentTarget }) => {
          if (loadingMore) return;
          if (currentTarget === currentTarget.ownerDocument.activeElement) focusAfterExpansion.current = { groupId, trigger: currentTarget };
          if (!expanded) setExpandedGroups(current => new Set(current).add(groupId));
          if (page?.isFetchNextPageError) void page.fetchNextPage();
        },
      }, pageFailed
        ? text("Retry loading threads", "Повторить загрузку тредов")
        : loadingMore ? text("Loading…", "Загрузка…") : text("Show more...", "Показать ещё...")));
  }

  function emptyRows(status) {
    return h("div", { className: "threadpalette-general-label" },
      status === "ready" ? text("No threads yet", "Тредов пока нет")
        : status === "loading" ? text("Loading…", "Загрузка…") : text("Couldn't load threads.", "Не удалось загрузить треды."));
  }

  // BB's keyboard navigation should visit each rendered thread once across both lists.
  const treeThreadIds = new Set();
  function projectRow(project) {
    const open = projectOverrides.get(project.id) ?? activeProjects.has(project.id);
    const projectPage = projectPages.get(project.id);
    const own = withPinnedThreads((paged ? projectPage?.threads : projectThreads.get(project.id)) ?? EMPTY_THREADS, project.id);
    const ownStatus = paged ? projectPage?.status ?? "loading" : status;
    const grouped = project.id === parent?.id && childIds.size > 0;
    const appearance = appearances.values[project.id] ?? {};
    const generalOpen = collapsedGeneral !== project.id;
    const rowsOpen = open && (!grouped || generalOpen);
    const rows = rowsOpen && threadRows(project.id, own, (thread, rowRef) => {
      treeThreadIds.add(thread.id);
      return h(ThreadRow, { key: thread.id, text, thread, activeThreadId, onNavigate, shortcutTarget: true, showDetails: settings?.showThreadDetails, rowRef });
    }, projectPage?.page);
    const ownRows = grouped
      ? open && (own.length > 0 || (paged && (!generalOpen || ownStatus !== "ready" || pinnedStatus !== "ready"))) && h("div", { key: "general" },
        h("button", {
          type: "button", className: "threadpalette-project-toggle threadpalette-general-toggle", "aria-expanded": generalOpen,
          onClick: () => setCollapsedGeneral(generalOpen ? project.id : null),
        }, h(Icon, { name: "ChevronRight", className: "threadpalette-chevron", "aria-hidden": true }), text("General Threads", "Общие треды")),
        generalOpen && h("div", { className: "threadpalette-project-contents" }, rows, paged && !own.length && (ownStatus !== "ready" || pinnedStatus === "ready") && emptyRows(ownStatus)))
      : rows;
    const children = open && grouped && Array.from(childIds, id => projectsById.get(id)).sort(activeProjectsFirst).map(projectRow);
    const below = grouped && appearance.generalThreadsPosition === "below";
    return h("div", { key: project.id, className: "threadpalette-project", "data-sidebar-project-id": project.id },
      h(ProjectHeading, {
        text, appearance, ready: appearances.ready, edit: () => setEditingId(project.id),
        project, open, toggle: () => toggleProject(project.id, open),
        newThread: () => { navigate.toCompose({ projectId: project.id, focusPrompt: true }); onNavigate(); },
      }),
      open && h("div", { className: grouped ? "threadpalette-project-contents threadpalette-project-tree" : "threadpalette-project-contents" },
        paged && rowsOpen && h(ProjectThreadPage, { projectId: project.id, report: reportProjectPage }),
        !below && ownRows,
        children,
        below && ownRows,
        !own.length && !grouped && (paged || ownStatus === "ready")
          && (!paged || ownStatus !== "ready" || pinnedStatus === "ready") && emptyRows(ownStatus)));
  }

  const projectRows = visibleProjects.sort(activeProjectsFirst).map(projectRow);
  const allThreads = withPinnedThreads(visibleThreads);
  const allRows = allThreadsOpen && threadRows(null, allThreads, (thread, rowRef) => h(ThreadRow, {
    key: thread.id, text, thread, activeThreadId, onNavigate, showDetails: settings?.showThreadDetails, rowRef,
    shortcutTarget: !treeThreadIds.has(thread.id),
    projectName: projectsById.get(thread.projectId)?.name ?? text("No project", "Без проекта"),
  }), allThreadsPage);
  // A group can close with its parent or when its last active thread finishes.
  if (openExpandedGroups.size !== expandedGroups.size) setExpandedGroups(openExpandedGroups);

  return h("div", { className: "threadpalette-thread-list" },
    h("section", { "aria-label": text("Projects", "Проекты") },
      h("h2", { className: "threadpalette-section-title" }, text("Projects", "Проекты")),
      appearances.error && h("div", { role: "alert" }, text("Couldn't sync project appearance. ", "Не удалось синхронизировать оформление проектов. "),
        h("button", { type: "button", onClick: appearances.retry }, text("Retry", "Повторить"))),
      projectRows),
    h("section", { "aria-label": text("All threads", "Все треды") },
      h("h2", { className: "threadpalette-section-title" },
        h("button", {
          type: "button", className: "threadpalette-project-toggle", "aria-expanded": allThreadsOpen,
          onClick: () => setAllThreadsOpen(open => !open),
        }, h(Icon, { name: "ChevronRight", className: "threadpalette-chevron", "aria-hidden": true }), text("All threads", "Все треды"))),
      allThreadsOpen && h("div", { className: "threadpalette-project-contents" },
        allRows, !allThreads.length && (!paged || status !== "ready" || pinnedStatus === "ready") && emptyRows(status))),
    h(ArchiveButton, { text }),
    editing && h(AppearanceEditor, {
      project: editing, initial: appearances.values[editingId],
      showGeneralThreadsPosition: editingId === parent?.id && childIds.size > 0,
      onSave: settings => appearances.save({ projectId: editingId, settings }),
      onClose: () => setEditingId(null),
    }));
}
