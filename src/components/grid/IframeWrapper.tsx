import React, { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { DisableIcon, ExportIcon, IssueIcon } from "@/src/components/ui/Icons";
import { SiteBadge } from "@/src/components/ui/SiteBadge";
import { Spinner } from "@/src/components/ui/Spinner";

const LOAD_TIMEOUT_MS = 15000;

const STATUS_CLASSES = {
  loading: "bg-warning animate-pulse",
  ready: "bg-success",
  error: "bg-error",
} as const;

interface IframeWrapperProps {
  siteName: string;
  siteUrl: string;
  onDisable: (siteName: string) => void;
  onShare: (siteName: string) => void;
}

/** Remount with a new React key to load a different URL. */
export const IframeWrapper = React.memo(function IframeWrapper({
  siteName,
  siteUrl,
  onDisable,
  onShare,
}: IframeWrapperProps) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<keyof typeof STATUS_CLASSES>("loading");

  useEffect(() => {
    if (status !== "loading") return;
    const timeoutId = setTimeout(() => setStatus("error"), LOAD_TIMEOUT_MS);
    return () => clearTimeout(timeoutId);
  }, [status]);

  const handleLoad = useCallback(() => setStatus("ready"), []);

  return (
    <section
      aria-label={siteName}
      className="flex flex-col w-full h-full min-h-0 bg-surface border border-border rounded-xl overflow-hidden"
    >
      <div className="h-10 border-b border-border flex items-center pl-2.5 pr-1.5 gap-2 shrink-0">
        <SiteBadge siteName={siteName} />
        <span className="text-sm font-medium truncate text-text select-none">{siteName}</span>
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${STATUS_CLASSES[status]}`} />
        <div className="flex-1" />

        <button
          type="button"
          onClick={() => onShare(siteName)}
          className="p-1.5 rounded-md text-text-secondary hover:text-primary hover:bg-primary/10 cursor-pointer transition-colors"
          title={t("share.title")}
          aria-label={`${t("share.title")}: ${siteName}`}
        >
          <ExportIcon className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDisable(siteName)}
          className="p-1.5 rounded-md text-text-secondary hover:text-error hover:bg-error/10 cursor-pointer transition-colors"
          title={t("batch.disableSite")}
          aria-label={`${t("batch.disableSite")}: ${siteName}`}
        >
          <DisableIcon className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 relative w-full min-h-0">
        {status !== "error" && (
          <iframe
            src={siteUrl}
            className="w-full h-full border-none block"
            allow="clipboard-read; clipboard-write; microphone; camera; geolocation; autoplay; fullscreen; picture-in-picture; storage-access; web-share; compute-pressure"
            onLoad={handleLoad}
            title={siteName}
          />
        )}

        {status === "loading" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface z-10">
            <Spinner className="w-7 h-7" />
            <span className="text-sm text-text-secondary">{t("batch.loading")}</span>
          </div>
        )}

        {status === "error" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
            <IssueIcon className="w-8 h-8 mb-3 text-error" />
            <h3 className="text-text font-semibold mb-1">{t("error.loadFailed", { siteName })}</h3>
            <p className="text-sm text-text-secondary mb-5 max-w-60">
              {t("error.timeout", { siteName })}
            </p>
            <button
              type="button"
              onClick={() => setStatus("loading")}
              className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-hover cursor-pointer transition-colors"
            >
              {t("error.retry")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
});
