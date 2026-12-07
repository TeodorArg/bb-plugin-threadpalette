// This script runs in the installed iPhone web app even after its window closes.
export const workerScript = `
self.addEventListener("push", event => {
  const notice = event.data.json();
  event.waitUntil(self.registration.showNotification(notice.heading || "Turn finished", {
    body: notice.title,
    tag: "threadpalette-" + notice.threadId,
    data: { threadId: notice.threadId },
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const id = event.notification.data?.threadId;
  if (typeof id !== "string" || !/^thr_[A-Za-z0-9_-]+$/.test(id)) return;
  const url = new URL("/threads/" + id, self.location.origin).href;
  event.waitUntil(self.clients.openWindow(url));
});
`;
