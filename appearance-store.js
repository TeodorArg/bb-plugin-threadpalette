import {
  experimental_useRpcMutation as useMutation,
  experimental_useRpcQuery as useQuery,
  useRealtimeConnectionState,
} from "@get-bb/plugin-sdk/app";
import { useEffect, useMemo, useRef, useState } from "react";
import { appearanceContract as contract, iconChoices, isProjectEmoji } from "./appearance-contract.js";

function legacyAppearance(id) {
  try {
    const raw = localStorage.getItem("threadpalette.project-appearance." + id);
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return null;
    const settings = {};
    if (isProjectEmoji(saved.emoji)) settings.emoji = saved.emoji;
    else if (iconChoices.has(saved.icon)) settings.icon = saved.icon;
    for (const field of ["iconColor", "nameColor"]) {
      if (typeof saved[field] === "string" && /^#[0-9a-f]{6}$/i.test(saved[field])) settings[field] = saved[field];
    }
    if (saved.bold === true) settings.bold = true;
    return Object.keys(settings).length ? settings : null;
  } catch {
    return null;
  }
}

export function useAppearances(projects) {
  const { data, error, refetch } = useQuery({ contract, method: "appearance.list", input: null });
  const { mutate: save } = useMutation({ contract, method: "appearance.save",
    optimistic({ projectId, settings }, cache) {
      cache.update("appearance.list", null, rows => ({ ...rows, [projectId]: settings }));
    },
  });
  const { mutate: importAppearance } = useMutation({ contract, method: "appearance.import" });
  const connection = useRealtimeConnectionState();
  const attempted = useRef(new Set());
  const [importError, setImportError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const local = useMemo(() => {
    const rows = {};
    for (const project of projects) {
      const settings = legacyAppearance(project.id);
      if (settings) rows[project.id] = settings;
    }
    return rows;
  }, [projects]);

  useEffect(() => {
    if (connection !== "connected") {
      attempted.current.clear();
      return;
    }
    if (!data) return;
    for (const [projectId, settings] of Object.entries(local)) {
      if (Object.hasOwn(data, projectId) || attempted.current.has(projectId)) continue;
      attempted.current.add(projectId);
      // Only the first import can fill an absent project. A saved reset wins too.
      importAppearance({ projectId, settings }).catch(() => setImportError(true));
    }
  }, [connection, data, local, importAppearance, attempt]);

  function retry() {
    attempted.current.clear();
    setImportError(false);
    setAttempt(current => current + 1);
    void refetch();
  }

  return {
    values: { ...local, ...data }, ready: data !== undefined, save, retry,
    error: error || (importError && Object.keys(local).some(id => !Object.hasOwn(data ?? {}, id))),
  };
}
