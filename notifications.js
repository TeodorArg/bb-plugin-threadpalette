import { useBbContext, useBbNavigate, useRpc, useSdk } from "@get-bb/plugin-sdk/app";
import { createElement as h, useEffect, useLayoutEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useText } from "./language.js";
import { isMainThread, isOwnerTurn, workerPath } from "./web-push-contract.js";

function homeScreen() {
  return navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
}

function isIPhoneSafari() {
  const agent = navigator.userAgent;
  return /iPhone/.test(agent) && (/Safari\//.test(agent) || homeScreen())
    && !/CriOS|FxiOS|EdgiOS|OPiOS|bbDesktop/.test(agent);
}

function canSubscribe() {
  return isIPhoneSafari() && homeScreen() && window.isSecureContext
    && "serviceWorker" in navigator && "PushManager" in window;
}

async function saveSubscription(rpc, subscription) {
  const { endpoint, keys } = subscription.toJSON();
  await rpc.call("webPush.subscribe", { endpoint, keys });
}

async function currentSubscription(rpc, subscription, publicKey) {
  if (!subscription) return null;
  const key = new Uint8Array(subscription.options.applicationServerKey);
  const expected = atob(publicKey.replace(/-/g, "+").replace(/_/g, "/"));
  if (key.length === expected.length && key.every((byte, i) => byte === expected.charCodeAt(i))) {
    return subscription;
  }

  // After a server key change, Apple requires a fresh subscription authorized by a tap.
  await subscription.unsubscribe();
  await rpc.call("webPush.unsubscribe", { endpoint: subscription.endpoint });
  return null;
}

async function refreshSubscription(rpc, text) {
  const url = new URL(workerPath, location.origin);
  const registration = await navigator.serviceWorker.getRegistration(url.href);
  // An unrelated worker at "/" can also match this URL.
  if (registration?.active?.scriptURL !== url.href) return;
  const subscription = await registration.pushManager.getSubscription();
  if (!subscription) return;
  await registration.update();
  const publicKey = await rpc.call("webPush.publicKey", {});
  if (await currentSubscription(rpc, subscription, publicKey)) {
    await saveSubscription(rpc, subscription);
  } else {
    toast.message(text("Turn on iPhone notifications again in ThreadPalette settings.",
      "Снова включите уведомления на iPhone в настройках ThreadPalette."));
  }
}

async function prepareWorker(text) {
  const registration = await navigator.serviceWorker.register(workerPath);
  if (registration.active?.state === "activated") return registration;
  const worker = registration.installing || registration.waiting || registration.active;
  const startError = text("The notification service could not start.", "Не удалось запустить службу уведомлений.");
  if (!worker) throw new Error(startError);
  // serviceWorker.ready waits for a worker controlling BB's page. Ours has a narrower scope.
  await new Promise((resolve, reject) => {
    function check() {
      if (worker.state !== "activated" && worker.state !== "redundant") return;
      worker.removeEventListener("statechange", check);
      if (worker.state === "activated") resolve();
      else reject(new Error(startError));
    }
    worker.addEventListener("statechange", check);
    check();
  });
  return registration;
}

function PushSettings() {
  const text = useText();
  const rpc = useRpc();
  const [setup, setSetup] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!canSubscribe()) return;
    let live = true;
    async function load() {
      const [registration, publicKey] = await Promise.all([
        prepareWorker(text), rpc.call("webPush.publicKey", {}),
      ]);
      const existing = await registration.pushManager.getSubscription();
      const subscription = await currentSubscription(rpc, existing, publicKey);
      if (live) setSetup({ registration, publicKey, subscription });
    }
    load().catch(failure => { if (live) setError(failure.message); });
    return () => { live = false; };
  }, [rpc, attempt, text]);

  if (!isIPhoneSafari()) return null;
  if (!canSubscribe()) return h("p", { className: "text-sm text-muted-foreground" },
    homeScreen() ? text("iPhone notifications require HTTPS and Web Push support.",
      "Для уведомлений на iPhone нужны HTTPS и поддержка Web Push.")
      : text("To receive notifications when BB is closed, add BB to your Home Screen and open it from its icon.",
        "Чтобы получать уведомления при закрытом BB, добавьте его на экран «Домой» и откройте через значок."));

  async function toggle() {
    setBusy(true);
    setError("");
    try {
      if (setup.subscription) {
        const { endpoint } = setup.subscription;
        await setup.subscription.unsubscribe();
        setSetup({ ...setup, subscription: null });
        await rpc.call("webPush.unsubscribe", { endpoint });
      } else {
        // Safari requires subscribe() itself to run directly in the user's tap handler.
        const subscription = await setup.registration.pushManager.subscribe({
          userVisibleOnly: true, applicationServerKey: setup.publicKey,
        });
        try {
          await saveSubscription(rpc, subscription);
        } catch (failure) {
          await subscription.unsubscribe();
          throw failure;
        }
        setSetup({ ...setup, subscription });
      }
    } catch (failure) {
      setError(window.Notification?.permission === "denied"
        ? text("Allow notifications for BB in iPhone Settings, then try again.",
          "Разрешите уведомления для BB в настройках iPhone и повторите попытку.") : failure.message);
    } finally {
      setBusy(false);
    }
  }

  const buttonClass = "rounded-md border border-border px-3 py-2 text-sm disabled:opacity-50";
  return h("div", { className: "space-y-2" },
    h("p", { className: "text-sm text-muted-foreground" },
      text("Show notifications when a main thread starts, finishes or needs input, even when BB is in the background or closed.",
        "Получайте уведомления о начале и завершении работы в основном треде и о запросах ответа, даже когда BB свёрнут или закрыт.")),
    h("button", {
      type: "button", className: buttonClass, disabled: busy || (!setup && !error),
      onClick: setup ? toggle : () => { setError(""); setAttempt(value => value + 1); },
    }, setup ? (setup.subscription ? text("Turn off notifications", "Выключить уведомления") : text("Turn on notifications", "Включить уведомления"))
      : (error ? text("Retry", "Повторить") : text("Loading…", "Загрузка…"))),
    error && h("p", { className: "text-sm text-destructive", role: "alert" }, error));
}

const bannerPrefix = "threadpalette-background-chat-";
const bannerId = threadId => bannerPrefix + threadId;

function SafariNotifications() {
  const text = useText();
  const rpc = useRpc();
  const sdk = useSdk();
  const pending = useRef(new Map());
  useEffect(() => {
    if (canSubscribe() && window.Notification?.permission === "granted") {
      refreshSubscription(rpc, text).catch(() => {
        toast.error(text("Could not sync iPhone notifications. Reopen BB to retry.",
          "Не удалось синхронизировать уведомления на iPhone. Откройте BB ещё раз."));
      });
    }
  }, [rpc, text]);

  const { threadId } = useBbContext();
  const navigate = useBbNavigate();
  const current = useRef({ threadId, navigate, text });
  useLayoutEffect(() => {
    current.current = { threadId, navigate, text };
    if (threadId) pending.current.delete(threadId);
    if (threadId && isIPhoneSafari()) toast.dismiss(bannerId(threadId));
  }, [threadId, navigate, text]);

  useEffect(() => {
    if (!isIPhoneSafari()) return;
    let socket;
    let retryTimer;
    let retryDelay = 1000;

    function receive(event) {
      if (document.visibilityState !== "visible" || !isIPhoneSafari()) return;
      let signal;
      try { signal = JSON.parse(event.data); } catch { return; }
      if (signal?.type !== "plugin-signal") return;
      const start = signal.pluginId === "threadpalette" && signal.channel === "thread-start";
      if (!start && signal.pluginId !== "push-notifications") return;
      const notice = signal.payload;
      if (typeof notice?.threadId !== "string") return;
      const id = bannerId(notice.threadId);
      if (signal.channel === "notification-dismiss") {
        pending.current.delete(notice.threadId);
        toast.dismiss(id);
      } else if ((start || (signal.channel === "notification" && Array.isArray(notice.channels)
          && notice.channels.includes("web"))) && notice.threadId !== current.current.threadId
          && typeof notice.title === "string" && typeof (start ? notice.heading : notice.body) === "string") {
        const token = {};
        pending.current.set(notice.threadId, token);
        Promise.all([sdk.threads.get({ threadId: notice.threadId }), isOwnerTurn(sdk, notice.threadId)]).then(([thread, ownerTurn]) => {
          if (pending.current.get(notice.threadId) !== token || document.visibilityState !== "visible"
              || current.current.threadId === notice.threadId) return;
          pending.current.delete(notice.threadId);
          if (!isMainThread(thread) || !ownerTurn) return;
          toast.message(start ? notice.heading : notice.title, {
            id,
            description: start ? notice.title : notice.body,
            action: { label: current.current.text("Open chat", "Открыть чат"), onClick: () => current.current.navigate.toThread(notice.threadId) },
          });
        }).catch(() => { if (pending.current.get(notice.threadId) === token) pending.current.delete(notice.threadId); });
      }
    }

    function connect() {
      if (document.visibilityState !== "visible" || !isIPhoneSafari() || socket) return;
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
      pending.current.clear();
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
  }, [sdk]);
  return null;
}

export function registerNotifications(app) {
  app.slots.settingsSection({ id: "iphone-notifications", component: PushSettings });
  app.slots.experimental_appOverlay({ id: "safari-notifications", component: SafariNotifications });
}
