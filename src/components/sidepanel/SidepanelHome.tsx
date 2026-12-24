import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useFloatMode } from "@/src/hooks/useFloatMode";
import { useSettings } from "@/src/hooks/useSettings";
import { useSiteConfig } from "@/src/hooks/useSiteConfig";
import { SearchIcon, DetachIcon } from "@/src/components/ui/Icons";
import { ActiveSitesBar } from "@/src/components/grid/ActiveSitesBar";
import { ViralExampleCard } from "./ViralExampleCard";

export function SidepanelHome() {
  const { t } = useTranslation();
  const { isFloatActive, floatState } = useFloatMode();
  const { settings, setSiteEnabled } = useSettings();
  const { siteConfigs } = useSiteConfig();
  const [query, setQuery] = useState("");

  const handleSend = () => {
    const trimmed = query.trim();
    if (!trimmed) return;

    chrome.runtime.sendMessage({
      type: "DETACH_BATCH_SEARCH",
      query: trimmed,
    });
    setQuery("");
  };

  const handleOpenWindow = () => {
    chrome.runtime.sendMessage({ type: "DETACH_BATCH_SEARCH" });
  };

  const handleFocusWindow = () => {
    if (!floatState?.windowId) return;
    chrome.windows.update(floatState.windowId, { focused: true }).catch(() => {});
  };

  const handleCloseWindow = () => {
    if (!floatState?.windowId) return;
    chrome.windows.remove(floatState.windowId).catch(() => {});
  };

  return (
    <div className="flex flex-col gap-4 p-4">
      <ActiveSitesBar
        siteNames={siteConfigs.map((site) => site.name)}
        enabledSites={settings?.enabledSites ?? []}
        onToggle={(siteName, enabled) => void setSiteEnabled(siteName, enabled)}
      />

      <div className="rounded-2xl border border-border bg-surface p-2 shadow-sm transition-colors focus-within:border-primary/60">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("batch.inputPlaceholder")}
          aria-label={t("batch.inputPlaceholder")}
          className="block w-full min-h-24 max-h-56 resize-y bg-transparent p-2 text-sm leading-relaxed text-text placeholder:text-text-secondary outline-none"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!query.trim()}
          className="mt-1 w-full py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-semibold text-sm cursor-pointer transition-colors disabled:bg-surface-secondary disabled:text-text-secondary disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <SearchIcon className="w-4 h-4" />
          {t("nav.batchSearch")}
        </button>
      </div>

      {isFloatActive ? (
        <div className="p-3 rounded-xl border border-border bg-surface">
          <div className="flex items-center gap-2 mb-2.5 text-xs font-medium text-text">
            <span className="w-2 h-2 rounded-full bg-success shrink-0" />
            {t("sidepanel.windowActive")}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleFocusWindow}
              className="flex-1 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-medium cursor-pointer transition-colors"
            >
              {t("sidepanel.focusWindow")}
            </button>
            <button
              type="button"
              onClick={handleCloseWindow}
              className="flex-1 py-1.5 rounded-lg bg-error/10 hover:bg-error/20 text-error text-xs font-medium cursor-pointer transition-colors"
            >
              {t("sidepanel.closeWindow")}
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleOpenWindow}
          className="w-full py-2.5 rounded-xl border border-border hover:border-primary/50 bg-surface text-text text-xs font-medium cursor-pointer transition-colors flex items-center justify-center gap-2"
        >
          <DetachIcon className="w-3.5 h-3.5 text-primary" />
          {t("sidepanel.openWindow")}
        </button>
      )}

      <ViralExampleCard />
    </div>
  );
}
