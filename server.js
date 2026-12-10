import { registerHomeIcon } from "./home-icon-server.js";
import { registerWebPush, webPushMigrations } from "./web-push-server.js";
import { appearanceContract } from "./appearance-contract.js";

export default function register(bb) {
  const settings = bb.settings.define({
    language: {
      type: "select", label: "Language / Язык", options: ["en", "ru"],
      experimental_optionLabels: { en: "English", ru: "Русский" }, default: "en",
    },
    parentProject: { type: "project", label: "Parent project / Родительский проект" },
    childProjects: {
      type: "string", label: "Child project IDs / ID подпроектов", default: "",
      description: "Enter IDs in sidebar order, separated by commas or spaces. Укажите ID в нужном порядке через запятую или пробел.",
    },
    showThreadDetails: {
      type: "boolean", default: false,
      label: "Show provider and branch below thread titles / Показывать провайдера и ветку под названием треда",
    },
  });
  const db = bb.storage.database();
  bb.storage.migrate(db, [
    "CREATE TABLE project_appearance (project_id TEXT PRIMARY KEY, settings TEXT NOT NULL)",
    ...webPushMigrations,
  ]);
  registerWebPush(bb, db, settings);
  registerHomeIcon(bb, settings);

  const all = db.prepare("SELECT project_id, settings FROM project_appearance");
  const one = db.prepare("SELECT settings FROM project_appearance WHERE project_id = ?");
  const save = db.prepare(`
    INSERT INTO project_appearance (project_id, settings) VALUES (?, ?)
    ON CONFLICT (project_id) DO UPDATE SET settings = excluded.settings
    WHERE project_appearance.settings <> excluded.settings
  `);
  const seed = db.prepare("INSERT OR IGNORE INTO project_appearance (project_id, settings) VALUES (?, ?)");

  bb.rpc.register(appearanceContract, {
    "appearance.list"() {
      return Object.fromEntries(all.all().map(row => [row.project_id, JSON.parse(row.settings)]));
    },
    "appearance.save"({ projectId, settings }) {
      // Persist an empty object on reset so an older browser cannot restore its previous colors.
      if (save.run(projectId, JSON.stringify(settings)).changes) bb.rpc.experimental_invalidate(["appearances"]);
      return settings;
    },
    "appearance.import"({ projectId, settings }) {
      if (seed.run(projectId, JSON.stringify(settings)).changes) {
        bb.rpc.experimental_invalidate(["appearances"]);
        return settings;
      }
      return JSON.parse(one.get(projectId).settings);
    },
  });
}
