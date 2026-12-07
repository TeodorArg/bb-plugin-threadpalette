import { experimental_Icon as Icon } from "@get-bb/plugin-sdk/app";
import { createElement as h, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import editorStyles from "./appearance-editor.css" with { type: "text" };

export const iconChoices = new Map([
  ["Folder", "Папка"], ["FileText", "Документ"], ["Code", "Код"], ["Bot", "Робот"],
  ["Rocket", "Ракета"], ["Zap", "Молния"], ["Server", "Сервер"], ["Smartphone", "Телефон"],
]);
// These two saved icon names have no glyph in the host registry.
export function ProjectIcon({ name, ...props }) {
  if (name !== "Rocket" && name !== "Server") return h(Icon, { name, ...props });
  return h("svg", {
    viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8,
    strokeLinecap: "round", strokeLinejoin: "round", focusable: false, ...props,
  }, name === "Rocket"
    ? h("g", null,
        h("path", { d: "M8 14c2-6 7-11 13-11 0 6-5 11-11 13zm0 0-4-1 3-4 4-.5M10 16l1 4 4-3 .5-4M7 17c-2 0-3 2-3 4 2 0 4-1 4-3" }),
        h("circle", { cx: 16.5, cy: 7.5, r: 1.5 }))
    : h("g", null,
        h("rect", { x: 3, y: 3, width: 18, height: 7, rx: 2 }),
        h("rect", { x: 3, y: 14, width: 18, height: 7, rx: 2 }),
        h("path", { d: "M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5" })));
}
const emojis = ["😀", "😊", "😎", "🤖", "🚀", "🔎", "✍️", "📊", "💼", "🌎", "🏡", "🎯", "🎨", "📚", "🧩", "⭐"];
const singleEmoji = new RegExp("^(?:\\p{RGI_Emoji}|\\p{Extended_Pictographic})$", "v");

export function isProjectEmoji(value) {
  return typeof value === "string" && singleEmoji.test(value);
}

function choice(label, content, selected, onClick) {
  return h("button", {
    key: label, type: "button", title: label, "aria-label": label,
    "aria-pressed": selected, onClick,
  }, content);
}

function colorField(label, value, set) {
  return h("div", { className: "threadpalette-appearance-line" },
    h("label", null, label, h("input", {
      type: "color", value: value || "#808080", onChange: event => set(event.target.value),
    })),
    h("button", {
      type: "button", disabled: !value, "aria-label": label + " по теме", onClick: () => set(undefined),
    }, "Цвет темы"));
}

export default function AppearanceEditor({ project, initial, onSave, onClose }) {
  const dialog = useRef(null);
  const tabs = useRef({});
  const id = useId();
  const [draft, setDraft] = useState(initial || {});
  const [mode, setMode] = useState(initial?.emoji ? "emoji" : "icon");
  const [error, setError] = useState("");
  const emoji = (draft.emoji || "").trim();
  const emojiMode = mode === "emoji";
  const valid = !emojiMode || isProjectEmoji(emoji);
  const update = changes => setDraft(previous => ({ ...previous, ...changes }));

  useLayoutEffect(() => {
    const element = dialog.current;
    const viewport = window.visualViewport;
    function fitKeyboard() {
      if (!viewport || viewport.scale !== 1) return;
      element.style.setProperty("--threadpalette-visible-height", viewport.height + "px");
      element.style.setProperty("--threadpalette-visible-top", viewport.offsetTop + "px");
    }
    fitKeyboard();
    viewport?.addEventListener("resize", fitKeyboard);
    viewport?.addEventListener("scroll", fitKeyboard);
    element.showModal();
    return () => {
      element.close();
      viewport?.removeEventListener("resize", fitKeyboard);
      viewport?.removeEventListener("scroll", fitKeyboard);
    };
  }, []);

  function tab(key, label) {
    const selected = key === mode;
    function handleKey(event) {
      let next;
      switch (event.key) {
        case "ArrowLeft":
        case "ArrowRight": next = key === "icon" ? "emoji" : "icon"; break;
        case "Home": next = "icon"; break;
        case "End": next = "emoji"; break;
        default: return;
      }
      event.preventDefault();
      setMode(next);
      tabs.current[next].focus();
    }
    return h("button", {
      type: "button", role: "tab", id: id + "-" + key, tabIndex: selected ? 0 : -1,
      "aria-selected": selected, "aria-controls": id + "-" + key + "-panel",
      ref: node => { tabs.current[key] = node; },
      onClick: () => setMode(key), onKeyDown: handleKey,
    }, label);
  }

  function save(event) {
    event.preventDefault();
    if (!valid) return;
    try {
      const settings = {};
      if (emojiMode) settings.emoji = emoji;
      else if (draft.icon) settings.icon = draft.icon;
      if (draft.iconColor) settings.iconColor = draft.iconColor;
      if (draft.nameColor) settings.nameColor = draft.nameColor;
      if (draft.bold) settings.bold = true;
      onSave(settings);
    } catch {
      setError("Не удалось сохранить оформление. Попробуйте ещё раз.");
    }
  }

  const modal = h("dialog", {
    ref: dialog, className: "threadpalette-appearance", "aria-labelledby": id + "-title",
    "data-bb-plugin": "threadpalette", "data-bb-plugin-root": "",
    onCancel: event => { event.preventDefault(); onClose(); },
  }, h("style", null, editorStyles), h("form", { onSubmit: save },
    h("header", null,
      h("h2", { id: id + "-title" }, "Оформление проекта"),
      h("div", { className: "threadpalette-appearance-preview", role: "group", "aria-label": "Предпросмотр" },
        emojiMode
          ? h("span", { className: "threadpalette-appearance-emoji", "aria-hidden": true }, valid ? emoji : "")
          : h("span", { className: "threadpalette-project-icon", style: { color: draft.iconColor } },
              h(ProjectIcon, { name: draft.icon || "Folder", "aria-hidden": true })),
        h("span", { style: { color: draft.nameColor, fontWeight: draft.bold ? 700 : 550 } }, project.name))),

    h("div", { className: "threadpalette-appearance-body" },
      h("div", { role: "tablist", "aria-label": "Тип значка", className: "threadpalette-appearance-tabs" },
        tab("icon", "Иконка"), tab("emoji", "Эмодзи")),

      h("div", { role: "tabpanel", id: id + "-icon-panel", "aria-labelledby": id + "-icon", hidden: emojiMode },
        h("div", { className: "threadpalette-appearance-grid", role: "group", "aria-label": "Выбор иконки" },
          [...iconChoices].map(([name, label]) => choice(label, h(ProjectIcon, { name, "aria-hidden": true }),
            (draft.icon || "Folder") === name, () => update({ icon: name })))),
        colorField("Цвет иконки", draft.iconColor, iconColor => update({ iconColor }))),

      h("div", { role: "tabpanel", id: id + "-emoji-panel", "aria-labelledby": id + "-emoji", hidden: !emojiMode },
        h("div", { className: "threadpalette-appearance-grid", role: "group", "aria-label": "Выбор эмодзи" },
          emojis.map(item => choice(item, item, item === emoji, () => update({ emoji: item })))),
        h("label", { className: "threadpalette-appearance-custom" }, "Свой эмодзи",
          h("input", {
            type: "text", value: draft.emoji || "", placeholder: "Вставьте эмодзи", autoComplete: "off",
            "aria-describedby": id + "-emoji-hint", "aria-invalid": Boolean(emoji && !valid),
            onChange: event => update({ emoji: event.target.value }),
          })),
        h("small", { id: id + "-emoji-hint" }, emoji && !valid ? "Выберите один эмодзи." : "Можно вставить эмодзи с клавиатуры.")),

      colorField("Цвет названия", draft.nameColor, nameColor => update({ nameColor })),
      h("label", { className: "threadpalette-appearance-bold" },
        h("input", { type: "checkbox", checked: Boolean(draft.bold), onChange: event => update({ bold: event.target.checked }) }),
        "Жирное название")),

    h("footer", null,
      error && h("p", { role: "alert" }, error),
      h("div", { className: "threadpalette-appearance-actions" },
        h("button", {
          type: "button", onClick: () => { setDraft({}); setMode("icon"); setError(""); },
        }, "Сбросить"),
        h("button", { type: "button", onClick: onClose }, "Отмена"),
        h("button", { type: "submit", disabled: !valid }, "Сохранить")))));
  return createPortal(modal, document.body);
}
