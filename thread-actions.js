import * as ContextMenu from "@radix-ui/react-context-menu";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  experimental_Icon as Icon,
  experimental_useThreadActions as useThreadActions,
  experimental_useThreadRequests as useThreadRequests,
  useSdk,
} from "@get-bb/plugin-sdk/app";
import { createElement as h, Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { automationTargetIds, cascadeThreadIds, listArchiveThreads } from "./archive-candidates.js";

function ActionRows({ entries, primitive, archive }) {
  let previousGroup;
  return entries.map(({ key, group, action }) => {
    const separator = previousGroup !== undefined && previousGroup !== group;
    previousGroup = group;
    const icon = h(Icon, { name: action.icon, "aria-hidden": true });
    const label = h("span", { className: "threadpalette-action-label" }, action.label,
      action.detail && h("small", null, action.detail));
    const row = action.choices
      ? h(primitive.Sub, null,
        h(primitive.SubTrigger, { className: "threadpalette-action-item", disabled: action.disabled },
          icon, label, h(Icon, { name: "ChevronRight", "aria-hidden": true })),
        h(primitive.Portal, null, h(primitive.SubContent, { className: "threadpalette-action-menu" },
          action.choices.items.map(choice => h(primitive.Item, {
            key: choice.id, className: "threadpalette-action-item", disabled: choice.disabled,
            "aria-current": choice.selected ? "true" : undefined,
            onSelect: () => void action.run(choice.id),
          }, choice.icon && h(Icon, { name: choice.icon, "aria-hidden": true }),
          h("span", { className: "threadpalette-action-label" }, choice.label),
          choice.selected && h(Icon, { name: "Check", "aria-hidden": true }))),
          action.choices.hint && h("div", { className: "threadpalette-action-hint" }, action.choices.hint))))
      : h(primitive.Item, {
        className: "threadpalette-action-item", disabled: action.disabled,
        "data-destructive": action.variant === "destructive" || undefined,
        onSelect: () => key === "bb--core/archive" ? void archive() : void action.run(),
      }, icon, label);
    return h(Fragment, { key }, separator && h(primitive.Separator, { className: "threadpalette-action-separator" }), row);
  });
}

export default function ThreadActions({ thread, text, children }) {
  const sdk = useSdk();
  const entries = useThreadActions(thread);
  const { requestArchive } = useThreadRequests();
  const [notice, setNotice] = useState(null);
  const dialog = useRef(null);
  const operation = useRef(null);
  const detailId = useId();

  useLayoutEffect(() => {
    if (!notice) return;
    dialog.current.showModal();
    return () => dialog.current?.close();
  }, [notice]);
  useEffect(() => () => operation.current?.abort(), []);

  async function archive() {
    if (operation.current) return;
    const controller = new AbortController();
    operation.current = controller;
    try {
      const threads = await listArchiveThreads(sdk.threads, controller.signal);
      if (controller.signal.aborted) return;
      if (!threads.some(row => row.id === thread.id && row.archivedAt === null)) throw new Error("Thread unavailable");
      const affected = cascadeThreadIds(threads, [thread.id]);
      const protectedIds = await automationTargetIds(affected, sdk.plugins, controller.signal);
      if (controller.signal.aborted) return;
      if (protectedIds.size) {
        setNotice(text("This thread cannot be archived because it or a related thread is an automation target.",
          "Нельзя архивировать этот тред: он или связанный тред используется автоматизацией."));
        return;
      }
      await requestArchive([thread.id]);
    } catch {
      if (!controller.signal.aborted) setNotice(text("Couldn't check the thread or its automations. Try again.",
        "Не удалось проверить тред или его автоматизации. Попробуйте ещё раз."));
    } finally {
      if (operation.current === controller) operation.current = null;
    }
  }

  const menu = primitive => h(ActionRows, { entries, primitive, archive });
  return h(Fragment, null,
    h(ContextMenu.Root, null,
      h(ContextMenu.Trigger, { asChild: true }, children),
      h(ContextMenu.Portal, null, h(ContextMenu.Content, { className: "threadpalette-action-menu" }, menu(ContextMenu)))),
    h(DropdownMenu.Root, null,
      h(DropdownMenu.Trigger, { asChild: true }, h("button", {
        type: "button", className: "threadpalette-thread-menu", "aria-label": text("Thread actions", "Действия с тредом"),
      }, "⋯")),
      h(DropdownMenu.Portal, null, h(DropdownMenu.Content, {
        className: "threadpalette-action-menu", align: "end", sideOffset: 4,
      }, menu(DropdownMenu)))),
    notice && h("dialog", { ref: dialog, className: "threadpalette-archive-dialog", "aria-describedby": detailId,
      onCancel: event => { event.preventDefault(); setNotice(null); } },
    h("p", { id: detailId, role: "alert" }, notice),
    h("div", { className: "threadpalette-archive-actions" },
      h("button", { type: "button", autoFocus: true, onClick: () => setNotice(null) }, text("Close", "Закрыть")))));
}
