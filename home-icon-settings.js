import { useText } from "./language.js";
import { iconBase } from "./home-icon-url.js";
import { createElement as h } from "react";

const route = "/api/v1/plugins/threadpalette/http/";
const installPath = route + "home-icon-install";

function HomeIconSettings() {
  const text = useText();
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  return h("section", { className: "space-y-2" },
    h("h3", { className: "text-sm font-medium" }, text("Home screen icon", "Значок на главном экране")),
    h("div", { className: "flex items-center gap-3" },
      h("img", { src: route + "home-icon-512.png", width: 64, height: 64,
        className: "shrink-0 rounded-xl", alt: text("BB home screen icon", "Значок BB для главного экрана") }),
      standalone ? h("label", { className: "block min-w-0 text-sm" },
        text("Open this link in Safari or Chrome to add BB with this icon.",
          "Откройте ссылку в Safari или Chrome, чтобы добавить BB на главный экран с этим значком."),
        h("input", { type: "url", readOnly: true, value: new URL(installPath, location.href).href,
          onFocus: event => event.target.select(),
          className: "mt-1 block w-full rounded-md border border-border px-2 py-1" }))
        : h("a", { href: installPath, className: "text-sm font-medium underline" },
          text("Add BB with this icon", "Добавить BB с этим значком"))));
}

export function registerHomeIcon(app) {
  app.contentScripts.register({
    id: "home-screen-icon",
    mount() {
      const originals = [];
      function replaceLink(rel, href, attributes) {
        const original = document.head.querySelector('link[rel="' + rel + '"]');
        const link = document.createElement("link");
        if (original) link.id = original.id;
        link.rel = rel;
        link.href = href;
        Object.assign(link, attributes);
        if (original) original.replaceWith(link);
        else document.head.append(link);
        originals.push(() => original ? link.replaceWith(original) : link.remove());
      }
      replaceLink("apple-touch-icon", iconBase + "home-icon-512.png", { sizes: "512x512" });
      replaceLink("manifest", route + "home-icon.webmanifest", { crossOrigin: "use-credentials" });
      return () => originals.forEach(restore => restore());
    },
  });
  app.slots.settingsSection({
    id: "home-screen-icon",
    component: HomeIconSettings,
  });
}
