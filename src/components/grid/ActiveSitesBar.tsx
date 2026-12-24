import { SiteBadge } from "@/src/components/ui/SiteBadge";

interface ActiveSitesBarProps {
  siteNames: string[];
  enabledSites: string[];
  onToggle: (siteName: string, enabled: boolean) => void;
}

export function ActiveSitesBar({ siteNames, enabledSites, onToggle }: ActiveSitesBarProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {siteNames.map((name) => {
        const enabled = enabledSites.includes(name);
        return (
          <button
            key={name}
            type="button"
            onClick={() => onToggle(name, !enabled)}
            aria-pressed={enabled}
            className={`flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
              enabled
                ? "bg-surface border-primary/50 text-text"
                : "bg-transparent border-border text-text-secondary hover:text-text hover:border-text-secondary/50"
            }`}
          >
            <SiteBadge
              siteName={name}
              className={`w-5 h-5 transition-opacity ${enabled ? "" : "opacity-40 grayscale"}`}
            />
            {name}
          </button>
        );
      })}
    </div>
  );
}
