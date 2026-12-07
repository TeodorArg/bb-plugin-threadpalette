import { useSettings } from "@get-bb/plugin-sdk/app";

const english = (en, ru) => en;
const russian = (en, ru) => ru;

export function useText() {
  const { values } = useSettings();
  return values?.language === "ru" ? russian : english;
}
