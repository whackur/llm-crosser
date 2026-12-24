import { useState, useCallback } from "react";
import { ALL_SITES_NAME } from "@/src/lib/constants";
import { requestConversation } from "@/src/lib/conversation-request";
import { formatConversation, formatAllConversations } from "@/src/lib/html-to-markdown";
import type { ConversationData } from "@/src/lib/content-extractor";
import type { ContentExtractor, SiteConfig, SiteListItem } from "@/src/types/site";
import type { ExportHistoryEntry } from "@/src/types/history";

interface ShareState {
  isOpen: boolean;
  siteName: string;
  content: string;
}

interface UseConversationShareOptions {
  siteList: SiteListItem[];
  siteConfigs: SiteConfig[];
  addExportEntry: (entry: ExportHistoryEntry) => Promise<void>;
}

interface UseConversationShareReturn {
  shareState: ShareState;
  isExtracting: boolean;
  handleShare: (siteName: string) => Promise<void>;
  handleShareAll: () => Promise<void>;
  handleExportSave: (name: string, content: string, exportSiteName: string) => void;
  closeSharePopup: () => void;
}

export function useConversationShare(
  options: UseConversationShareOptions,
): UseConversationShareReturn {
  const { siteList, siteConfigs, addExportEntry } = options;
  const [shareState, setShareState] = useState<ShareState>({
    isOpen: false,
    siteName: "",
    content: "",
  });
  const [isExtracting, setIsExtracting] = useState(false);

  const extractFromSite = useCallback(
    async (siteName: string, contentExtractor: ContentExtractor) => {
      const site = siteList.find((s) => s.name === siteName);
      return site ? requestConversation(site, contentExtractor) : null;
    },
    [siteList],
  );

  const handleShareAll = useCallback(async () => {
    const enabledSites = siteList.filter((s) => s.enabled);
    if (enabledSites.length === 0) return;

    setIsExtracting(true);
    try {
      const results: Array<{ siteName: string; data: ConversationData }> = [];
      for (const site of enabledSites) {
        const config = siteConfigs.find((c) => c.name === site.name);
        if (!config?.contentExtractor) {
          results.push({ siteName: site.name, data: { messages: [] } });
          continue;
        }
        const data = await extractFromSite(site.name, config.contentExtractor);
        results.push({ siteName: site.name, data: data ?? { messages: [] } });
      }

      const markdown = formatAllConversations(results);
      setShareState({ isOpen: true, siteName: ALL_SITES_NAME, content: markdown });
    } finally {
      setIsExtracting(false);
    }
  }, [siteList, siteConfigs, extractFromSite]);

  const handleShare = useCallback(
    async (siteName: string) => {
      try {
        const config = siteConfigs.find((c) => c.name === siteName);
        if (!config?.contentExtractor) {
          setShareState({
            isOpen: true,
            siteName,
            content: "No content extractor configured for this site.",
          });
          return;
        }
        const data = await extractFromSite(siteName, config.contentExtractor);
        let markdown = "No conversation content extracted yet.";
        if (data && data.messages && data.messages.length > 0) {
          markdown = formatConversation(data);
        }
        setShareState({ isOpen: true, siteName, content: markdown });
      } catch {
        setShareState({
          isOpen: true,
          siteName,
          content: "Failed to extract conversation content.",
        });
      }
    },
    [siteConfigs, extractFromSite],
  );

  const handleExportSave = useCallback(
    (name: string, content: string, exportSiteName: string) => {
      const entry: ExportHistoryEntry = {
        id: crypto.randomUUID(),
        name,
        siteName: exportSiteName,
        content,
        timestamp: Date.now(),
        exportType: exportSiteName === ALL_SITES_NAME ? "all" : "single",
      };
      void addExportEntry(entry);
    },
    [addExportEntry],
  );

  const closeSharePopup = useCallback(() => {
    setShareState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return {
    shareState,
    isExtracting,
    handleShare,
    handleShareAll,
    handleExportSave,
    closeSharePopup,
  };
}
