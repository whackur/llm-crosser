import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { CheckIcon, CloseIcon, CopyIcon, DownloadIcon, SaveIcon } from "@/src/components/ui/Icons";
import { TemplateChip } from "@/src/components/ui/TemplateChip";
import { ALL_SITES_NAME } from "@/src/lib/constants";
import { copyText, downloadMarkdown } from "@/src/lib/markdown-export";
import { applyTemplate } from "@/src/lib/query-template";
import type { PromptTemplate } from "@/src/types/settings";

const SECONDARY_BUTTON =
  "bg-surface text-text px-3 py-2 rounded-lg text-sm font-medium border border-border hover:border-primary/50 cursor-pointer transition-colors flex items-center gap-1.5 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed";

interface SharePopupProps {
  isOpen: boolean;
  onClose: () => void;
  siteName: string;
  markdownContent: string;
  exportAllTemplates?: PromptTemplate[];
  defaultExportName?: string;
  onSave?: (name: string, content: string, siteName: string) => void;
}

export const SharePopup: React.FC<SharePopupProps> = ({
  isOpen,
  onClose,
  siteName,
  markdownContent,
  exportAllTemplates = [],
  defaultExportName = "",
  onSave,
}) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(null);
  const [exportName, setExportName] = useState("");

  const isExportAll = siteName === ALL_SITES_NAME;
  const templates = isExportAll ? exportAllTemplates : [];

  const displayContent = useMemo(() => {
    if (!activeTemplateId) return markdownContent;
    const tpl = templates.find((tp) => tp.id === activeTemplateId);
    if (!tpl) return markdownContent;
    return applyTemplate(tpl.template, markdownContent);
  }, [markdownContent, activeTemplateId, templates]);

  useEffect(() => {
    if (!isOpen) {
      setActiveTemplateId(null);
      setSaved(false);
      return;
    }
    const timestamp = new Date().toISOString().slice(0, 10);
    setExportName(defaultExportName || `${siteName} - ${timestamp}`);
  }, [isOpen, defaultExportName, siteName]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  const saveToHistory = useCallback(() => {
    if (saved || !onSave) return;
    onSave(exportName.trim() || siteName, displayContent, siteName);
    setSaved(true);
  }, [saved, onSave, exportName, displayContent, siteName]);

  const handleCopy = async () => {
    if (await copyText(displayContent)) setCopied(true);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-in fade-in duration-200"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={`${t("share.title")} — ${siteName}`}
    >
      <div className="bg-surface rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[80vh] flex flex-col border border-border animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-text text-base">
            {t("share.title")} — {siteName}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-secondary hover:text-text hover:bg-surface-secondary cursor-pointer transition-colors"
            aria-label={t("share.close")}
          >
            <CloseIcon className="w-4.5 h-4.5" />
          </button>
        </div>

        {templates.length > 0 && (
          <div className="px-5 py-3 flex items-center gap-2 flex-wrap border-b border-border">
            <span className="text-xs text-text-secondary font-medium mr-1">
              {t("share.wrapWith")}
            </span>
            {templates.map((tpl) => (
              <TemplateChip
                key={tpl.id}
                name={tpl.name}
                isActive={activeTemplateId === tpl.id}
                onClick={() => setActiveTemplateId((prev) => (prev === tpl.id ? null : tpl.id))}
              />
            ))}
          </div>
        )}

        <pre className="flex-1 overflow-y-auto px-5 py-4 text-sm leading-relaxed font-mono whitespace-pre-wrap break-words text-text">
          {displayContent}
        </pre>

        <div className="flex flex-wrap items-center gap-2 px-5 py-4 border-t border-border">
          <input
            type="text"
            value={exportName}
            onChange={(e) => setExportName(e.target.value)}
            placeholder={t("share.exportName")}
            aria-label={t("share.exportName")}
            className="flex-1 min-w-40 px-3 py-2 bg-surface-secondary border border-border rounded-lg text-sm text-text placeholder:text-text-secondary"
          />
          <button
            type="button"
            onClick={saveToHistory}
            disabled={saved || !onSave}
            className={SECONDARY_BUTTON}
          >
            <SaveIcon className="w-4 h-4" />
            {saved ? t("share.saved") : t("share.saveToHistory")}
          </button>
          <button
            type="button"
            onClick={() => downloadMarkdown(siteName, displayContent)}
            className={SECONDARY_BUTTON}
          >
            <DownloadIcon className="w-4 h-4" />
            {t("share.download")}
          </button>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="bg-primary text-on-primary px-3 py-2 rounded-lg text-sm font-semibold hover:bg-primary-hover cursor-pointer transition-colors flex items-center gap-1.5 shrink-0"
          >
            {copied ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
            {copied ? t("share.copied") : t("share.copyMarkdown")}
          </button>
        </div>
      </div>
    </div>
  );
};
