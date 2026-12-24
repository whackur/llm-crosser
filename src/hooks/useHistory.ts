import { historyStore } from "../lib/history-stores";
import { useStoredEntries } from "./useStoredEntries";

export function useHistory() {
  const { entries, clearAll, ...rest } = useStoredEntries(historyStore);
  return { history: entries, clearHistory: clearAll, ...rest };
}
