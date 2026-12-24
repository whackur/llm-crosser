export interface EntryStore<T extends { id: string }> {
  key: string;
  getAll: () => Promise<T[]>;
  add: (entry: T) => Promise<void>;
  update: (id: string, updates: Partial<T>) => Promise<void>;
  remove: (id: string) => Promise<void>;
  clear: () => Promise<void>;
}

/** Newest-first list of entries persisted under a single chrome.storage.local key. */
export function createEntryStore<T extends { id: string }>(key: string): EntryStore<T> {
  const getAll = async (): Promise<T[]> => {
    const result = await chrome.storage.local.get(key);
    return (result[key] as T[] | undefined) ?? [];
  };
  const save = (entries: T[]): Promise<void> => chrome.storage.local.set({ [key]: entries });

  return {
    key,
    getAll,
    add: async (entry) => save([entry, ...(await getAll())]),
    update: async (id, updates) =>
      save((await getAll()).map((entry) => (entry.id === id ? { ...entry, ...updates } : entry))),
    remove: async (id) => save((await getAll()).filter((entry) => entry.id !== id)),
    clear: () => save([]),
  };
}
