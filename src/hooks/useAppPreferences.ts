import { useEffect } from "react";
import type { UserSettings } from "../types/settings";
import { i18n } from "../i18n";
import { useSettings } from "./useSettings";
import { useTheme } from "./useTheme";

/** Applies the stored theme and language to the page; null until settings are loaded. */
export function useAppPreferences(): UserSettings | null {
  const { settings } = useSettings();
  const language = settings?.language;

  useTheme(settings?.theme);

  useEffect(() => {
    if (!language) return;
    document.documentElement.lang = language;
    void i18n.changeLanguage(language);
  }, [language]);

  return settings;
}
