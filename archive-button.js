import {
  experimental_Icon as Icon,
  experimental_useThreadRequests as useThreadRequests,
  useSdk,
} from "@get-bb/plugin-sdk/app";
import { createElement as h, Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { archiveCandidateIds, automationTargetIds, cascadeThreadIds, excludeOpenTerminals, listArchiveThreads } from "./archive-candidates.js";

export default function ArchiveButton({ text }) {
  const sdk = useSdk();
  const { requestArchive } = useThreadRequests();
  const [view, setView] = useState(null);
  const [archiving, setArchiving] = useState(false);
  const operation = useRef(null);
  const trigger = useRef(null);
  const dialog = useRef(null);
  const titleId = useId();
  const detailId = useId();

  const open = view !== null;
  useLayoutEffect(() => {
    if (!open) return;
    const element = dialog.current;
    element.showModal();
    return () => {
      element.close();
      trigger.current?.focus();
    };
  }, [open]);

  useEffect(() => () => operation.current?.abort(), []);

  function close() {
    operation.current?.abort();
    setView(null);
  }

  async function review(confirmedIds = null) {
    if (operation.current && !operation.current.signal.aborted) return;
    const controller = new AbortController();
    operation.current = controller;
    setView({ status: "loading" });
    try {
      const threads = await listArchiveThreads(sdk.threads, controller.signal);
      if (controller.signal.aborted) return;
      const now = Date.now();
      const candidates = archiveCandidateIds(threads, now);
      const affected = cascadeThreadIds(threads, candidates);
      const withoutOpenTerminals = new Set(await excludeOpenTerminals(affected, sdk.terminals, controller.signal));
      if (controller.signal.aborted) return;
      const targets = await automationTargetIds(affected, sdk.plugins, controller.signal);
      if (controller.signal.aborted) return;
      const blocked = new Set(affected.filter(id => !withoutOpenTerminals.has(id) || targets.has(id)));
      const eligibleIds = archiveCandidateIds(threads, now, blocked);
      if (!confirmedIds) {
        setView({ status: "ready", ids: eligibleIds });
        return;
      }

      const eligible = new Set(eligibleIds);
      const ids = confirmedIds.filter(id => eligible.has(id));
      if (ids.length !== confirmedIds.length) {
        setView({ status: "ready", ids, changed: true });
        return;
      }

      setView(null);
      setArchiving(true);
      await requestArchive(ids);
    } catch {
      if (!controller.signal.aborted) setView({ status: "error" });
    } finally {
      if (operation.current === controller) {
        operation.current = null;
        setArchiving(false);
      }
    }
  }

  const count = view?.ids?.length ?? 0;
  return h(Fragment, null,
    h("button", {
      type: "button", className: "threadpalette-project-toggle threadpalette-archive",
      "aria-haspopup": "dialog", "aria-disabled": archiving, onClick: () => void review(),
      ref: trigger,
    }, h(Icon, { name: "Archive", "aria-hidden": true }),
    archiving ? text("Archiving…", "Архивация…") : text("Archive old threads", "В архив")),
    view && h("dialog", {
      ref: dialog, className: "threadpalette-archive-dialog",
      "aria-labelledby": titleId, "aria-describedby": detailId,
      onCancel: event => { event.preventDefault(); close(); },
    },
    h("h2", { id: titleId }, text("Archive old threads", "Архивировать старые треды")),
    h("p", { id: detailId, role: view.status === "error" ? "alert" : "status" },
      view.status === "loading" ? text("Checking threads…", "Проверяем треды…")
        : view.status === "error" ? text("Couldn't check threads or automations. Close and try again.", "Не удалось проверить треды или автоматизации. Закройте окно и попробуйте ещё раз.")
        : count ? text(`Threads to archive: ${count}. Last updated more than 48 hours ago.`, `Тредов к архивации: ${count}. Последнее обновление было больше 48 часов назад.`)
        : text("No eligible threads to archive.", "Подходящих тредов для архивации нет.")),
    view.changed && h("p", null, text("The selection changed. Review the new count.", "Список изменился. Проверьте новое количество.")),
    h("div", { className: "threadpalette-archive-actions" },
      h("button", { type: "button", autoFocus: true, onClick: close },
        count || view.status === "loading" ? text("Cancel", "Отмена") : text("Close", "Закрыть")),
      count > 0 && h("button", {
        type: "button", onClick: () => void review(view.ids),
      }, text("Archive", "В архив")))));
}
