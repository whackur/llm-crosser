import type { UserSettings } from "../types/settings";
import { SETTINGS_KEY, DEFAULT_SETTINGS } from "./constants";

async function readStoredSettings(): Promise<Partial<UserSettings> | undefined> {
  const result = await chrome.storage.local.get(SETTINGS_KEY);
  return result[SETTINGS_KEY] as Partial<UserSettings> | undefined;
}

export async function getSettings(): Promise<UserSettings> {
  const merged: UserSettings = { ...DEFAULT_SETTINGS, ...(await readStoredSettings()) };

  // Older releases stored a per-site automation toggle that no longer exists.
  if ("disabledAutomationSites" in merged) {
    delete (merged as unknown as Record<string, unknown>)["disabledAutomationSites"];
    void chrome.storage.local.set({ [SETTINGS_KEY]: merged });
  }
  return merged;
}

export async function updateSettings(partial: Partial<UserSettings>): Promise<UserSettings> {
  const merged: UserSettings = {
    ...DEFAULT_SETTINGS,
    ...(await readStoredSettings()),
    ...partial,
  };
  await chrome.storage.local.set({ [SETTINGS_KEY]: merged });
  return merged;
}
