import { useState, useEffect, useCallback } from "react";
import type { EntryStore } from "../lib/entry-store";

interface UseStoredEntriesReturn<T> {
  entries: T[];
  loading: boolean;
  addEntry: (entry: T) => Promise<void>;
  updateEntry: (id: string, updates: Partial<T>) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
}

/** Optimistic view of an entry store; reloads from storage when a write fails. */
export function useStoredEntries<T extends { id: string }>(
  store: EntryStore<T>,
): UseStoredEntriesReturn<T> {
  const [entries, setEntries] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleStorageChange = (changes: Record<string, chrome.storage.StorageChange>) => {
      const next = changes[store.key]?.newValue as T[] | undefined;
      if (next !== undefined) setEntries(next);
    };

    void store.getAll().then((loaded) => {
      setEntries(loaded);
      setLoading(false);
    });

    chrome.storage.onChanged.addListener(handleStorageChange);
    return () => chrome.storage.onChanged.removeListener(handleStorageChange);
  }, [store]);

  const persist = useCallback(
    async (write: Promise<void>) => {
      try {
        await write;
      } catch (error) {
        console.error(`[llm-crosser] Failed to write ${store.key}:`, error);
        setEntries(await store.getAll());
      }
    },
    [store],
  );

  const addEntry = useCallback(
    (entry: T) => {
      setEntries((prev) => [entry, ...prev]);
      return persist(store.add(entry));
    },
    [store, persist],
  );

  const updateEntry = useCallback(
    (id: string, updates: Partial<T>) => {
      setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
      return persist(store.update(id, updates));
    },
    [store, persist],
  );

  const deleteEntry = useCallback(
    (id: string) => {
      setEntries((prev) => prev.filter((e) => e.id !== id));
      return persist(store.remove(id));
    },
    [store, persist],
  );

  const clearAll = useCallback(() => {
    setEntries([]);
    return persist(store.clear());
  }, [store, persist]);

  return { entries, loading, addEntry, updateEntry, deleteEntry, clearAll };
}
