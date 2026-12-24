import type { ExportHistoryEntry, HistoryEntry } from "../types/history";
import { EXPORT_HISTORY_KEY, HISTORY_KEY } from "./constants";
import { createEntryStore } from "./entry-store";

export const historyStore = createEntryStore<HistoryEntry>(HISTORY_KEY);
export const exportHistoryStore = createEntryStore<ExportHistoryEntry>(EXPORT_HISTORY_KEY);
