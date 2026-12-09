// This script runs in the installed iPhone web app even after its window closes.
export const workerScript = `
function threadUrl(id, projectId) {
  if (typeof id !== "string" || !/^thr_[A-Za-z0-9_-]+$/.test(id)) return;
  const projectPath = typeof projectId === "string" && /^proj_[A-Za-z0-9_-]+$/.test(projectId)
    && projectId !== "proj_personal" ? "/projects/" + projectId : "";
  return new URL(projectPath + "/threads/" + id, self.location.origin).href;
}

self.addEventListener("push", event => {
  const notice = event.data.json();
  event.waitUntil(self.registration.showNotification(notice.heading || "Turn finished", {
    body: notice.title,
    navigate: threadUrl(notice.threadId, notice.projectId),
    tag: "threadpalette-" + notice.threadId,
    data: { threadId: notice.threadId, projectId: notice.projectId },
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const data = event.notification.data;
  const url = threadUrl(data?.threadId, data?.projectId);
  if (url) event.waitUntil(self.clients.openWindow(url));
});
`;
