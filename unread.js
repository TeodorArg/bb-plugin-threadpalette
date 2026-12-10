import { experimental_useSidebarThreads, useBbContext } from "@get-bb/plugin-sdk/app";
import { createElement } from "react";

function UnreadRows() {
  const { threads } = experimental_useSidebarThreads();
  const { threadId: openId } = useBbContext();
  const anchors = threads
    .filter(thread => thread.isUnread && thread.id !== openId)
    .map(thread => `[data-sidebar-thread-id="${CSS.escape(thread.id)}"]`);
  if (anchors.length === 0) return null;

  // The sidebar's completion dot omits child chats. Use BB's per-chat read state.
  const css = `
    [data-sidebar-rename-row][class~="group/thread-row"]:has(a:is(${anchors.join(",")})) {
      background-image: linear-gradient(to right,
        var(--timeline-accent) 3px,
        color-mix(in srgb, var(--timeline-accent) 13%, transparent) 3px
      );
      & .bb-thread-title { font-weight: 650; }
    }
  `;
  return createElement("style", { "data-threadpalette-unread": "" }, css);
}

export function registerUnread(app) {
  app.slots.experimental_appOverlay({
    id: "unread-rows",
    component: ({ experimental_skipLegacySidebarThreads }) =>
      experimental_skipLegacySidebarThreads ? null : createElement(UnreadRows),
  });
}
