import { exportHistoryStore } from "../lib/history-stores";
import { useStoredEntries } from "./useStoredEntries";

export function useExportHistory() {
  const { entries, ...rest } = useStoredEntries(exportHistoryStore);
  return { exportHistory: entries, ...rest };
}
