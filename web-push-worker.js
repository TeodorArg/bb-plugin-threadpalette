// This script runs in the installed iPhone web app even after its window closes.
export const workerScript = `
function threadUrl(id) {
  if (typeof id !== "string" || !/^thr_[A-Za-z0-9_-]+$/.test(id)) return;
  return new URL("/threads/" + id, self.location.origin).href;
}

self.addEventListener("push", event => {
  const notice = event.data.json();
  event.waitUntil(self.registration.showNotification(notice.heading || "Turn finished", {
    body: notice.title,
    navigate: threadUrl(notice.threadId),
    tag: "threadpalette-" + notice.threadId,
    data: { threadId: notice.threadId },
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = threadUrl(event.notification.data?.threadId);
  if (url) event.waitUntil(self.clients.openWindow(url));
});
`;
