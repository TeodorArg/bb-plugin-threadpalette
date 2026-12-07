import { useBbContext, useBbNavigate } from "@get-bb/plugin-sdk/app";
import { useEffect, useLayoutEffect, useRef } from "react";
import { toast } from "sonner";

function needsSafariBanner() {
  const agent = navigator.userAgent;
  return /iPhone/.test(agent) && /Safari\//.test(agent)
    && !/CriOS|FxiOS|EdgiOS|OPiOS|bbDesktop/.test(agent)
    && window.Notification?.permission !== "granted";
}

const bannerPrefix = "threadpalette-background-chat-";
const bannerId = threadId => bannerPrefix + threadId;

function SafariNotifications() {
  const { threadId } = useBbContext();
  const navigate = useBbNavigate();
  const current = useRef({ threadId, navigate });
  useLayoutEffect(() => {
    current.current = { threadId, navigate };
    if (threadId && needsSafariBanner()) toast.dismiss(bannerId(threadId));
  }, [threadId, navigate]);

  useEffect(() => {
    if (!needsSafariBanner()) return;
    let socket;
    let retryTimer;
    let retryDelay = 1000;

    function receive(event) {
      if (document.visibilityState !== "visible" || !needsSafariBanner()) return;
      let signal;
      try { signal = JSON.parse(event.data); } catch { return; }
      if (signal?.type !== "plugin-signal" || signal.pluginId !== "push-notifications") return;
      const notice = signal.payload;
      if (typeof notice?.threadId !== "string") return;
      const id = bannerId(notice.threadId);
      if (signal.channel === "notification-dismiss") {
        toast.dismiss(id);
      } else if (signal.channel === "notification" && Array.isArray(notice.channels)
          && notice.channels.includes("web") && notice.threadId !== current.current.threadId
          && typeof notice.title === "string" && typeof notice.body === "string") {
        toast.message(notice.title, {
          id,
          description: notice.body,
          action: { label: "Open chat", onClick: () => current.current.navigate.toThread(notice.threadId) },
        });
      }
    }

    function connect() {
      if (document.visibilityState !== "visible" || !needsSafariBanner() || socket) return;
      const address = new URL("/ws", location.href);
      address.protocol = location.protocol === "https:" ? "wss:" : "ws:";
      // BB broadcasts plugin signals on /ws; useRealtime only receives our own namespace.
      socket = new WebSocket(address);
      socket.onmessage = receive;
      socket.onopen = () => { retryDelay = 1000; };
      socket.onclose = () => {
        socket = undefined;
        retryTimer = setTimeout(connect, retryDelay);
        retryDelay = Math.min(retryDelay * 2, 30000);
      };
    }

    function disconnect() {
      clearTimeout(retryTimer);
      if (!socket) return;
      socket.onclose = socket.onopen = socket.onmessage = null;
      socket.close();
      socket = undefined;
    }

    function updateVisibility() {
      if (document.visibilityState === "visible") connect();
      else disconnect();
    }

    document.addEventListener("visibilitychange", updateVisibility);
    updateVisibility();
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      disconnect();
      for (const { id } of toast.getToasts()) {
        if (typeof id === "string" && id.startsWith(bannerPrefix)) toast.dismiss(id);
      }
    };
  }, []);
  return null;
}

export function registerNotifications(app) {
  app.slots.experimental_appOverlay({ id: "safari-notifications", component: SafariNotifications });
}
