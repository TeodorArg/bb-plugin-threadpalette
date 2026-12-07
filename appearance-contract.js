export const iconChoices = new Map([
  ["Folder", "Folder"], ["FileText", "Document"], ["Code", "Code"], ["Bot", "Robot"],
  ["Rocket", "Rocket"], ["Zap", "Lightning"], ["Server", "Server"], ["Smartphone", "Phone"],
]);

const emoji = new RegExp("^(?:\\p{RGI_Emoji}|\\p{Extended_Pictographic})$", "v");

export function isProjectEmoji(value) {
  return typeof value === "string" && emoji.test(value);
}

const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const isProjectId = value => typeof value === "string" && /^proj_[a-zA-Z0-9_-]+$/.test(value);
const isColor = value => typeof value === "string" && /^#[a-f0-9]{6}$/i.test(value);
const fields = {
  icon: value => iconChoices.has(value),
  emoji: isProjectEmoji,
  iconColor: isColor,
  nameColor: isColor,
  bold: value => typeof value === "boolean",
  generalThreadsPosition: value => value === "above" || value === "below",
};

function isAppearance(value) {
  return isObject(value)
    && !(Object.hasOwn(value, "emoji") && Object.hasOwn(value, "icon"))
    && Object.entries(value).every(([key, entry]) => Object.hasOwn(fields, key) && fields[key](entry));
}

// BB RPC accepts Standard Schema v1 validators on both sides of the wire.
export function schema(accepts, message) {
  return { "~standard": {
    version: 1,
    vendor: "threadpalette",
    validate: value => accepts(value) ? { value } : { issues: [{ message }] },
  } };
}

const write = {
  input: schema(value => isObject(value) && Object.keys(value).length === 2
    && isProjectId(value.projectId) && isAppearance(value.settings), "Expected a project ID and appearance settings."),
  output: schema(isAppearance, "Invalid project appearance."),
};

export const appearanceContract = {
  "appearance.list": {
    input: schema(value => value === null, "Expected null."),
    output: schema(value => isObject(value)
      && Object.entries(value).every(([id, settings]) => isProjectId(id) && isAppearance(settings)),
    "Invalid project appearance list."),
    tags: () => ["appearances"],
  },
  "appearance.save": write,
  "appearance.import": write,
};
