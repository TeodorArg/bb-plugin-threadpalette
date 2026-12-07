import { definePluginApp } from "@get-bb/plugin-sdk/app";
import "./composer.css";
import "./thread-list.css";
import ThreadList from "./thread-list.js";
import { registerUnread } from "./unread.js";
import { registerNotifications } from "./notifications.js";

export default definePluginApp((app) => {
  app.slots.experimental_threadList({
    id: "projects",
    title: "Projects and threads",
    description: "Expandable projects followed by all visible threads, newest first.",
    component: ThreadList,
  });
  // Keep shell styles active while this plugin is enabled in the window.
  app.contentScripts.register({ id: "sidebar-and-composer", mount() {} });
  registerUnread(app);
  registerNotifications(app);
});
