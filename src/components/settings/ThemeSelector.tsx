import { useTranslation } from "react-i18next";
import { CheckIcon } from "@/src/components/ui/Icons";
import type { ThemeId } from "@/src/types/settings";

const THEMES: Array<{ id: ThemeId; labelKey: string }> = [
  { id: "midnight", labelKey: "settings.themeMidnight" },
  { id: "dawn", labelKey: "settings.themeDawn" },
  { id: "ocean", labelKey: "settings.themeOcean" },
  { id: "forest", labelKey: "settings.themeForest" },
  { id: "rose", labelKey: "settings.themeRose" },
  { id: "mint", labelKey: "settings.themeMint" },
];

interface ThemeSelectorProps {
  currentTheme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

export function ThemeSelector({ currentTheme, onThemeChange }: ThemeSelectorProps) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      {THEMES.map((theme) => {
        const isSelected = currentTheme === theme.id;

        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onThemeChange(theme.id)}
            aria-pressed={isSelected}
            className={`rounded-xl border overflow-hidden text-left cursor-pointer transition-colors ${
              isSelected ? "border-primary" : "border-border hover:border-primary/50"
            }`}
          >
            <div data-theme={theme.id} className="h-16 p-2 flex gap-1.5 bg-background">
              {[0, 1, 2].map((pane) => (
                <div
                  key={pane}
                  className="flex-1 rounded border border-border bg-surface p-1 flex flex-col gap-1"
                >
                  <div className="h-1 w-3/4 rounded-full bg-text opacity-60" />
                  <div className="h-1 rounded-full bg-text-secondary opacity-40" />
                  {pane === 0 && <div className="mt-auto h-1.5 w-1/2 rounded-full bg-primary" />}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between px-3 py-2 bg-surface text-xs font-medium text-text">
              {t(theme.labelKey)}
              {isSelected && <CheckIcon className="w-3.5 h-3.5 text-primary" />}
            </div>
          </button>
        );
      })}
    </div>
  );
}
