import { SiteBadge } from "@/src/components/ui/SiteBadge";
import type { SiteConfig } from "@/src/types";

interface SiteToggleListProps {
  sites: SiteConfig[];
  enabledSites: string[];
  onToggle: (siteName: string, isEnabled: boolean) => void;
}

export function SiteToggleList({ sites, enabledSites, onToggle }: SiteToggleListProps) {
  return (
    <ul className="rounded-xl border border-border bg-surface divide-y divide-border">
      {sites.map((site) => {
        const isEnabled = enabledSites.includes(site.name);

        return (
          <li key={site.name} className="flex items-center gap-3 px-3.5 py-3">
            <SiteBadge siteName={site.name} className="w-8 h-8" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-text truncate">{site.name}</div>
              <div className="text-xs text-text-secondary truncate">
                {new URL(site.url).hostname}
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isEnabled}
              aria-label={site.name}
              onClick={() => onToggle(site.name, !isEnabled)}
              className={`w-10 h-6 rounded-full relative shrink-0 cursor-pointer transition-colors ${
                isEnabled ? "bg-primary" : "bg-border"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  isEnabled ? "translate-x-4" : ""
                }`}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
