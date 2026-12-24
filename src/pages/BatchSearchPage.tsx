import { useCallback, useMemo, useRef } from "react";
import { QueryInputBar } from "@/src/components/query/QueryInputBar";
import { FileUploadButton } from "@/src/components/query/FileUploadButton";
import { GridToolbar } from "@/src/components/grid/GridToolbar";
import { IframeGrid } from "@/src/components/grid/IframeGrid";
import { IframeWrapper } from "@/src/components/grid/IframeWrapper";
import { SharePopup } from "@/src/components/share/SharePopup";
import { Spinner } from "@/src/components/ui/Spinner";
import { useSettings } from "@/src/hooks/useSettings";
import { useHistory } from "@/src/hooks/useHistory";
import { useExportHistory } from "@/src/hooks/useExportHistory";
import { useSiteConfig } from "@/src/hooks/useSiteConfig";
import { useQueryDispatch } from "@/src/hooks/useQueryDispatch";
import { useConversationShare } from "@/src/hooks/useConversationShare";
import { useOmniboxAutoSend } from "@/src/hooks/useOmniboxAutoSend";
import { useResetMechanism } from "@/src/hooks/useResetMechanism";
import type { SiteListItem } from "@/src/types/site";

export default function BatchSearchPage() {
  const { settings, loading: settingsLoading, updateSettings, setSiteEnabled } = useSettings();
  const { history, loading: historyLoading, addEntry, updateEntry } = useHistory();
  const { addEntry: addExportEntry } = useExportHistory();
  const { siteConfigs, loading: configLoading } = useSiteConfig();
  const siteList = useMemo<SiteListItem[]>(
    () =>
      siteConfigs.map((site) => ({
        name: site.name,
        url: site.url,
        enabled: settings?.enabledSites.includes(site.name) ?? false,
      })),
    [siteConfigs, settings?.enabledSites],
  );
  const enabledSites = useMemo(() => siteList.filter((site) => site.enabled), [siteList]);

  const { isQuerying, sendQuery, sendFiles, resetQuery } = useQueryDispatch({
    siteList,
    siteConfigs,
    addEntry,
    updateEntry,
  });
  const sendQueryRef = useRef(sendQuery);
  sendQueryRef.current = sendQuery;

  const { resetKey, siteUrlOverrides, setSiteUrlOverrides } = useResetMechanism({
    onReset: () => {
      resetQuery();
      resetAutoSendState();
    },
  });
  const { urlQuery, resetAutoSendState } = useOmniboxAutoSend({
    handleSendRef: sendQueryRef,
    settingsLoading,
    configLoading,
    settingsReady: !!settings,
    history,
    historyLoading,
    onHistoryRestore: setSiteUrlOverrides,
  });
  const {
    shareState,
    isExtracting,
    handleShare,
    handleShareAll,
    handleExportSave,
    closeSharePopup,
  } = useConversationShare({ siteList, siteConfigs, addExportEntry });

  const handleDisableSite = useCallback(
    (siteName: string) => void setSiteEnabled(siteName, false),
    [setSiteEnabled],
  );

  const renderIframe = useCallback(
    (site: SiteListItem) => {
      const url = siteUrlOverrides[site.name] || site.url;
      return (
        <IframeWrapper
          key={`${resetKey}-${url}`}
          siteName={site.name}
          siteUrl={url}
          onDisable={handleDisableSite}
          onShare={handleShare}
        />
      );
    },
    [handleShare, handleDisableSite, siteUrlOverrides, resetKey],
  );

  if (settingsLoading || configLoading || !settings) {
    return (
      <div className="flex items-center justify-center h-full">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full">
      <GridToolbar
        layout={settings.gridLayout}
        columns={settings.gridColumns}
        onLayoutChange={(gridLayout) => void updateSettings({ gridLayout })}
        onColumnsChange={(gridColumns) => void updateSettings({ gridColumns })}
        onShareAll={handleShareAll}
        isExtracting={isExtracting}
        canExport={enabledSites.length > 0}
      />
      <div className="flex-1 min-h-0">
        <IframeGrid
          layout={settings.gridLayout}
          columns={settings.gridColumns}
          sites={enabledSites}
          renderIframe={renderIframe}
        />
      </div>
      <div className="px-3 pb-3 pt-1 shrink-0">
        <QueryInputBar
          onSend={sendQuery}
          initialQuery={urlQuery}
          promptTemplates={settings.promptTemplates}
          disabled={isQuerying}
          attachment={<FileUploadButton onFilesSelected={sendFiles} disabled={isQuerying} />}
        />
      </div>
      <SharePopup
        isOpen={shareState.isOpen}
        onClose={closeSharePopup}
        siteName={shareState.siteName}
        markdownContent={shareState.content}
        exportAllTemplates={settings.exportAllTemplates}
        defaultExportName={settings.defaultExportName}
        onSave={handleExportSave}
      />
    </div>
  );
}
