import { experimental_Icon as Icon } from "@get-bb/plugin-sdk/app";
import { createElement as h, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import editorStyles from "./appearance-editor.css" with { type: "text" };

import { iconChoices, isProjectEmoji } from "./appearance-contract.js";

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
function choice(label, content, selected, onClick) {
  return h("button", {
    key: label, type: "button", title: label, "aria-label": label,
    "aria-pressed": selected, onClick,
  }, content);
}

function colorField(label, value, set) {
  return h("label", { className: "threadpalette-appearance-line" }, label,
    h("input", {
      type: "color", value, onChange: event => set(event.target.value),
    }));
}

export default function AppearanceEditor({ project, initial, showGeneralThreadsPosition, onSave, onClose }) {
  const dialog = useRef(null);
  const tabs = useRef({});
  const id = useId();
  const [themeColor, setThemeColor] = useState("#000000");
  const [draft, setDraft] = useState(initial || {});
  const [mode, setMode] = useState(initial?.emoji ? "emoji" : "icon");
  const [saving, setSaving] = useState(false);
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
    // The native picker takes sRGB hex, while BB themes can use CSS color functions.
    const swatch = document.createElement("canvas");
    swatch.width = swatch.height = 1;
    const context = swatch.getContext("2d");
    if (context) {
      context.fillStyle = getComputedStyle(element).color;
      context.fillRect(0, 0, 1, 1);
      const rgb = context.getImageData(0, 0, 1, 1).data.slice(0, 3);
      setThemeColor("#" + Array.from(rgb, byte => byte.toString(16).padStart(2, "0")).join(""));
    }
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

  async function save(event) {
    event.preventDefault();
    if (!valid || saving) return;
    setSaving(true);
    setError("");
    try {
      const settings = {};
      if (emojiMode) settings.emoji = emoji;
      else if (draft.icon) settings.icon = draft.icon;
      if (draft.iconColor) settings.iconColor = draft.iconColor;
      if (draft.nameColor) settings.nameColor = draft.nameColor;
      if (draft.bold) settings.bold = true;
      if (draft.generalThreadsPosition === "below") settings.generalThreadsPosition = "below";
      await onSave(settings);
      onClose();
    } catch {
      setSaving(false);
      setError("Couldn't save your changes. Try again.");
    }
  }

  const modal = h("dialog", {
    ref: dialog, className: "threadpalette-appearance", "aria-labelledby": id + "-title",
    "data-bb-plugin": "threadpalette", "data-bb-plugin-root": "",
    onCancel: event => { event.preventDefault(); if (!saving) onClose(); },
  }, h("style", null, editorStyles), h("form", { onSubmit: save, "aria-busy": saving, inert: saving },
    h("header", null,
      h("h2", { id: id + "-title" }, "Project appearance"),
      h("div", { className: "threadpalette-appearance-preview", role: "group", "aria-label": "Preview" },
        emojiMode
          ? h("span", { className: "threadpalette-appearance-emoji", "aria-hidden": true }, valid ? emoji : "")
          : h("span", { className: "threadpalette-project-icon", style: { color: draft.iconColor } },
              h(ProjectIcon, { name: draft.icon || "Folder", "aria-hidden": true })),
        h("span", { style: { color: draft.nameColor, fontWeight: draft.bold ? 800 : 400 } }, project.name))),

    h("div", { className: "threadpalette-appearance-body" },
      h("div", { role: "tablist", "aria-label": "Project symbol", className: "threadpalette-appearance-tabs" },
        tab("icon", "Icon"), tab("emoji", "Emoji")),

      h("div", { role: "tabpanel", id: id + "-icon-panel", "aria-labelledby": id + "-icon", hidden: emojiMode },
        h("div", { className: "threadpalette-appearance-grid", role: "group", "aria-label": "Choose an icon" },
          [...iconChoices].map(([name, label]) => choice(label, h(ProjectIcon, { name, "aria-hidden": true }),
            (draft.icon || "Folder") === name, () => update({ icon: name })))),
        colorField("Icon color", draft.iconColor || themeColor, iconColor => update({ iconColor }))),

      h("div", { role: "tabpanel", id: id + "-emoji-panel", "aria-labelledby": id + "-emoji", hidden: !emojiMode },
        h("div", { className: "threadpalette-appearance-grid", role: "group", "aria-label": "Choose an emoji" },
          emojis.map(item => choice(item, item, item === emoji, () => update({ emoji: item })))),
        h("label", { className: "threadpalette-appearance-custom" }, "Custom emoji",
          h("input", {
            type: "text", value: draft.emoji || "", placeholder: "Paste an emoji", autoComplete: "off",
            "aria-describedby": id + "-emoji-hint", "aria-invalid": Boolean(emoji && !valid),
            onChange: event => update({ emoji: event.target.value }),
          })),
        h("small", { id: id + "-emoji-hint" }, emoji && !valid ? "Choose a single emoji." : "You can also use your emoji keyboard.")),

      colorField("Name color", draft.nameColor || themeColor, nameColor => update({ nameColor })),
      h("label", { className: "threadpalette-appearance-bold" },
        h("input", { type: "checkbox", checked: Boolean(draft.bold), onChange: event => update({ bold: event.target.checked }) }),
        "Bold project name"),
      showGeneralThreadsPosition && h("label", { className: "threadpalette-appearance-line" }, "General Threads position",
        h("select", {
          value: draft.generalThreadsPosition || "above",
          onChange: event => update({ generalThreadsPosition: event.target.value }),
        }, h("option", { value: "above" }, "Above projects"), h("option", { value: "below" }, "Below projects")))),

    h("footer", null,
      error && h("p", { role: "alert" }, error),
      h("div", { className: "threadpalette-appearance-actions" },
        h("button", {
          type: "button", onClick: () => { setDraft({}); setMode("icon"); setError(""); },
        }, "Reset"),
        h("button", { type: "button", onClick: onClose }, "Cancel"),
        h("button", { type: "submit", disabled: !valid || saving }, saving ? "Saving…" : "Save")))));
  return createPortal(modal, document.body);
}
