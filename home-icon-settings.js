import { createElement as h } from "react";

const route = "/api/v1/plugins/threadpalette/http/";
const installPath = route + "home-icon-install";

function HomeIconSettings() {
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  return h("div", { className: "flex items-center gap-3" },
    h("img", { src: route + "home-icon-512.png", width: 64, height: 64,
      className: "shrink-0 rounded-xl", alt: "BB home screen icon" }),
    h("div", { className: "min-w-0 space-y-2" },
      standalone ? h("label", { className: "block text-sm" },
        "Open this link in Safari or Chrome to add BB with this icon.",
        h("input", { type: "url", readOnly: true, value: new URL(installPath, location.href).href,
          onFocus: event => event.target.select(),
          className: "mt-1 block w-full rounded-md border border-border px-2 py-1" }))
        : h("a", { href: installPath, className: "text-sm font-medium underline" },
          "Add BB with this icon")));
}

export function registerHomeIcon(app) {
  app.slots.settingsSection({
    id: "home-screen-icon",
    title: "Home screen icon",
    component: HomeIconSettings,
  });
}
