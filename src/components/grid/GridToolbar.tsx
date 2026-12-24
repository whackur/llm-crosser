import React from "react";
import { useTranslation } from "react-i18next";
import { ExportIcon, NewChatIcon } from "@/src/components/ui/Icons";
import { Spinner } from "@/src/components/ui/Spinner";
import type { GridColumns, GridLayout } from "@/src/types/settings";
import { ColumnIcon, GridLayoutIcon, SideBySideIcon } from "./LayoutIcons";

interface GridToolbarProps {
  layout: GridLayout;
  columns: GridColumns;
  onLayoutChange: (layout: GridLayout) => void;
  onColumnsChange: (columns: GridColumns) => void;
  onShareAll: () => void;
  isExtracting: boolean;
  canExport: boolean;
}

const COLUMN_OPTIONS: GridColumns[] = [1, 2, 3, 4];

const ToggleButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ label, isActive, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    title={label}
    aria-label={label}
    aria-pressed={isActive}
    className={`w-7 h-7 flex items-center justify-center rounded-md cursor-pointer transition-colors ${
      isActive
        ? "bg-primary text-on-primary"
        : "text-text-secondary hover:bg-border hover:text-text"
    }`}
  >
    {children}
  </button>
);

export function GridToolbar({
  layout,
  columns,
  onLayoutChange,
  onColumnsChange,
  onShareAll,
  isExtracting,
  canExport,
}: GridToolbarProps) {
  const { t } = useTranslation();

  return (
    <div className="brand-hairline relative flex items-center gap-2 h-12 px-3 bg-surface shrink-0">
      <img src="/icons/icon-48.png" alt="" className="w-6 h-6 rounded-md" />
      <span className="hidden sm:inline font-semibold text-sm tracking-tight text-text">
        LLM Crosser
      </span>
      <a
        href="#/?reset=true"
        className="ml-2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors"
      >
        <NewChatIcon className="w-3.5 h-3.5" />
        {t("nav.newChat")}
      </a>

      <div className="flex-1" />

      {layout === "grid" && (
        <div className="flex items-center gap-0.5 bg-surface-secondary rounded-lg p-0.5">
          {COLUMN_OPTIONS.map((option) => (
            <ToggleButton
              key={option}
              label={`${t("batch.columns")}: ${option}`}
              isActive={columns === option}
              onClick={() => onColumnsChange(option)}
            >
              <ColumnIcon columns={option} />
            </ToggleButton>
          ))}
        </div>
      )}

      <div className="flex items-center gap-0.5 bg-surface-secondary rounded-lg p-0.5">
        <ToggleButton
          label={t("batch.layoutSideBySide")}
          isActive={layout === "side-by-side"}
          onClick={() => onLayoutChange("side-by-side")}
        >
          <SideBySideIcon />
        </ToggleButton>
        <ToggleButton
          label={t("batch.layoutGrid")}
          isActive={layout === "grid"}
          onClick={() => onLayoutChange("grid")}
        >
          <GridLayoutIcon />
        </ToggleButton>
      </div>

      {canExport && (
        <button
          type="button"
          onClick={onShareAll}
          disabled={isExtracting}
          aria-label={t("share.exportAll")}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-primary hover:bg-primary/10 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isExtracting ? (
            <Spinner className="w-3.5 h-3.5" />
          ) : (
            <ExportIcon className="w-3.5 h-3.5" />
          )}
          <span className="hidden sm:inline">{t("share.exportAll")}</span>
        </button>
      )}
    </div>
  );
}
