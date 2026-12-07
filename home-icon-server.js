import { iconBase } from "./home-icon-url.js";
import icon512 from "./assets/home-icon-512.png" with { type: "bytes" };
import icon192 from "./assets/home-icon-192.png" with { type: "bytes" };

const largeIcon = "home-icon-512.png";
const smallIcon = "home-icon-192.png";
const manifest = {
  id: "/",
  name: "BB",
  short_name: "BB",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#ffffff",
  theme_color: "#ffffff",
  icons: [
    { src: iconBase + smallIcon, sizes: "192x192", type: "image/png", purpose: "any" },
    { src: iconBase + largeIcon, sizes: "512x512", type: "image/png", purpose: "any" },
  ],
};

function installPage(language) {
  const russian = language === "ru";
  return `<!doctype html>
<html lang="${russian ? "ru" : "en"}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="BB">
  <title>BB</title>
  <link rel="manifest" crossorigin="use-credentials" href="./home-icon.webmanifest">
  <link rel="apple-touch-icon" sizes="512x512" href="${iconBase}${largeIcon}">
  <link rel="icon" type="image/png" href="${iconBase}${smallIcon}">
  <script>
    if (navigator.standalone || matchMedia("(display-mode: standalone)").matches) {
      location.replace("/");
    }
  </script>
  <style>
    :root { color-scheme: light dark; font: 100%/1.5 system-ui, sans-serif; }
    body { margin: 0; padding: 2.5rem 1.5rem; }
    main { max-width: 26rem; margin: 0 auto; }
    img { border-radius: 24%; }
    h1 { font-size: 1.6rem; line-height: 1.2; }
    h2 { margin: 1.5em 0 .25em; font-size: 1.05rem; }
    p { margin: 0 0 1em; }
  </style>
</head>
<body><main>
  <img src="${smallIcon}" width="96" height="96" alt="${russian ? "Значок BB для главного экрана" : "BB Home Screen icon"}">
  <h1>${russian ? "Добавьте BB на главный экран" : "Add BB to your Home Screen"}</h1>
  <h2>iPhone</h2>
  <p>${russian
    ? "В Safari нажмите <strong>«Поделиться»</strong>, затем <strong>«На экран „Домой“»</strong>. Если появится переключатель <strong>«Открыть как веб-приложение»</strong>, включите его. Нажмите <strong>«Добавить»</strong>."
    : "In Safari on this page, tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>. Turn on <strong>Open as Web App</strong> if shown, then tap <strong>Add</strong>."}</p>
  <h2>Android</h2>
  <p>${russian
    ? "В меню Chrome выберите <strong>«Установить и создать ярлык»</strong>. Если Chrome предложит установить приложение, нажмите <strong>«Установить»</strong>. Если ярлык снова откроет эту страницу, нажмите <strong>«Открыть BB»</strong>."
    : "In Chrome on this page, open the menu and tap <strong>Install and create shortcut</strong>. Choose <strong>Install</strong> if Chrome offers it. A browser shortcut may reopen this page. Use <strong>Open BB</strong> below to continue."}</p>
  <a href="/">${russian ? "Открыть BB" : "Open BB"}</a>
</main></body></html>`;
}

export function registerHomeIcon(bb, settings) {
  bb.http.route("GET", "/home-icon-install", async () => new Response(installPage((await settings.get()).language), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  }));
  bb.http.route("GET", "/home-icon.webmanifest", () => new Response(JSON.stringify(manifest), {
    headers: { "Content-Type": "application/manifest+json" },
  }));
  for (const [filename, png] of [[largeIcon, icon512], [smallIcon, icon192]]) {
    bb.http.route("GET", "/" + filename, () => new Response(png, {
      headers: { "Content-Type": "image/png", "Cache-Control": "no-cache" },
    }));
  }
}
