import React from "react";
import { useTranslation } from "react-i18next";
import type { GridColumns, GridLayout } from "@/src/types/settings";
import type { SiteListItem } from "@/src/types/site";
import { SideBySideIcon } from "./LayoutIcons";

interface IframeGridProps {
  layout: GridLayout;
  columns: GridColumns;
  sites: SiteListItem[];
  renderIframe: (site: SiteListItem) => React.ReactNode;
}

const GRID_COLUMN_CLASSES: Record<GridColumns, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

export function IframeGrid({ layout, columns, sites, renderIframe }: IframeGridProps) {
  const { t } = useTranslation();

  if (sites.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <div className="w-14 h-14 mb-5 rounded-2xl bg-surface-secondary text-text-secondary flex items-center justify-center">
          <SideBySideIcon />
        </div>
        <h2 className="text-lg font-semibold text-text mb-1.5">{t("batch.noSitesTitle")}</h2>
        <p className="text-sm text-text-secondary max-w-xs">{t("batch.noSitesEnabled")}</p>
      </div>
    );
  }

  const isSideBySide = layout === "side-by-side";

  return (
    <div
      className={`h-full min-h-0 gap-2 p-2 ${
        isSideBySide
          ? "flex overflow-x-auto"
          : `grid overflow-hidden auto-rows-fr ${GRID_COLUMN_CLASSES[columns]}`
      }`}
    >
      {sites.map((site) => (
        <div key={site.name} className={`min-h-0 ${isSideBySide ? "flex-1 min-w-80" : "min-w-0"}`}>
          {renderIframe(site)}
        </div>
      ))}
    </div>
  );
}
