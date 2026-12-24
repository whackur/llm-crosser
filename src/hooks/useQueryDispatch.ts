import { useState, useCallback, useRef } from "react";
import type { HistoryEntry } from "@/src/types/history";
import type { SiteConfig, SiteListItem } from "@/src/types/site";
import { startConversationUrlCapture } from "@/src/lib/conversation-url-capture";
import { postToSiteFrame } from "@/src/lib/site-frame-finder";

const QUERY_STAGGER_MS = 200;
const FILE_STAGGER_MS = 500;

interface UseQueryDispatchOptions {
  siteList: SiteListItem[];
  siteConfigs: SiteConfig[];
  addEntry: (entry: HistoryEntry) => Promise<void>;
  updateEntry: (id: string, updates: Partial<HistoryEntry>) => Promise<void>;
}

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Sends queries and files to every enabled site frame and records the query in history. */
export function useQueryDispatch({
  siteList,
  siteConfigs,
  addEntry,
  updateEntry,
}: UseQueryDispatchOptions) {
  const [isQuerying, setIsQuerying] = useState(false);
  const stopUrlCaptureRef = useRef<(() => void) | null>(null);

  const sendQuery = useCallback(
    async (query: string) => {
      const enabledSites = siteList.filter((s) => s.enabled);
      if (enabledSites.length === 0) return;

      setIsQuerying(true);
      await Promise.all(
        enabledSites.map(async (site, i) => {
          await delay(i * QUERY_STAGGER_MS);
          const searchHandler = siteConfigs.find((c) => c.name === site.name)?.searchHandler;
          if (!searchHandler) return;
          postToSiteFrame(site.url, {
            type: "INJECT_QUERY_VIA_POST",
            siteName: site.name,
            query,
            searchHandler,
          });
        }),
      );

      const entryId = crypto.randomUUID();
      await addEntry({
        id: entryId,
        query,
        timestamp: Date.now(),
        siteResults: enabledSites.map((s) => ({ siteName: s.name })),
      });
      setIsQuerying(false);

      stopUrlCaptureRef.current?.();
      stopUrlCaptureRef.current = startConversationUrlCapture({
        sites: enabledSites,
        onCaptured: (siteResults) => {
          if (siteResults.some((r) => r.conversationUrl)) {
            void updateEntry(entryId, { siteResults });
          }
        },
      });
    },
    [siteList, siteConfigs, addEntry, updateEntry],
  );

  const sendFiles = useCallback(
    async (files: File[]) => {
      const enabledSites = siteList.filter((s) => s.enabled);
      if (files.length === 0 || enabledSites.length === 0) return;

      const fileData = await Promise.all(
        files.map(async (file) => ({
          arrayBuffer: await file.arrayBuffer(),
          type: file.type,
          fileName: file.name,
        })),
      );

      for (const [i, site] of enabledSites.entries()) {
        if (i > 0) await delay(FILE_STAGGER_MS);
        const config = siteConfigs.find((c) => c.name === site.name);
        postToSiteFrame(site.url, {
          type: "INJECT_FILE_VIA_POST",
          siteName: site.name,
          files: fileData,
          focusSelector: config?.fileUploadHandler?.steps?.[0]?.selector,
        });
      }
    },
    [siteList, siteConfigs],
  );

  const resetQuery = useCallback(() => {
    setIsQuerying(false);
    stopUrlCaptureRef.current?.();
    stopUrlCaptureRef.current = null;
  }, []);

  return { isQuerying, sendQuery, sendFiles, resetQuery };
}
