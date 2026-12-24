import { useTranslation } from "react-i18next";
import { CheckIcon, ChevronDownIcon, CopyIcon, TrashIcon } from "@/src/components/ui/Icons";
import type { ExportHistoryEntry } from "@/src/types/history";

interface ExportHistoryListProps {
  entries: ExportHistoryEntry[];
  expandedId: string | null;
  copiedId: string | null;
  onToggleExpand: (id: string | null) => void;
  onCopy: (e: React.MouseEvent, text: string, id: string) => void;
  onDelete: (id: string) => void;
  getRelativeTime: (timestamp: number) => string;
}

export function ExportHistoryList({
  entries,
  expandedId,
  copiedId,
  onToggleExpand,
  onCopy,
  onDelete,
  getRelativeTime,
}: ExportHistoryListProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-2">
      {entries.map((entry) => (
        <div
          key={entry.id}
          onClick={() => onToggleExpand(expandedId === entry.id ? null : entry.id)}
          className="p-3.5 bg-surface border border-border hover:border-primary/40 rounded-xl transition-colors cursor-pointer group"
        >
          <div className="flex justify-between items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm text-text truncate">{entry.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-surface rounded text-text-secondary border border-border">
                  {entry.siteName}
                </span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded border ${entry.exportType === "all" ? "bg-primary/10 text-primary border-primary/20" : "bg-surface text-text-secondary border-border"}`}
                >
                  {entry.exportType === "all" ? t("history.typeAll") : t("history.typeSingle")}
                </span>
              </div>
              <div className="text-xs text-text-secondary">{getRelativeTime(entry.timestamp)}</div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={t("share.copyMarkdown")}
                onClick={(e) => onCopy(e, entry.content, entry.id)}
                className="p-1.5 hover:bg-surface rounded text-text-secondary hover:text-primary transition-colors"
              >
                {copiedId === entry.id ? (
                  <CheckIcon className="w-4 h-4" />
                ) : (
                  <CopyIcon className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                aria-label={t("history.delete")}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(entry.id);
                }}
                className="p-1.5 hover:bg-error/10 rounded text-text-secondary hover:text-error transition-colors"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
              <ChevronDownIcon
                className={`w-4 h-4 text-text-secondary transition-transform ${expandedId === entry.id ? "rotate-180" : ""}`}
              />
            </div>
          </div>
          {expandedId === entry.id && (
            <div className="mt-3 pt-3 border-t border-border/50 text-xs text-text-secondary font-mono whitespace-pre-wrap">
              {entry.content.length > 200 ? `${entry.content.slice(0, 200)}...` : entry.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
