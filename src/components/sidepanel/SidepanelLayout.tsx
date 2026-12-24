import { Outlet, useLocation, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BrandHeader } from "@/src/components/ui/BrandHeader";
import { Spinner } from "@/src/components/ui/Spinner";
import {
  SearchIcon,
  HistoryIcon,
  SettingsIcon,
  StarIcon,
  IssueIcon,
} from "@/src/components/ui/Icons";
import { useAppPreferences } from "@/src/hooks/useAppPreferences";
import { useGitHubStars } from "@/src/hooks/useGitHubStars";
import { NEW_ISSUE_URL, STARGAZERS_URL } from "@/src/lib/project-links";
import { SidepanelHome } from "./SidepanelHome";

const NAV_ITEMS = [
  { path: "/", labelKey: "nav.batchSearch", Icon: SearchIcon },
  { path: "/history", labelKey: "nav.history", Icon: HistoryIcon },
  { path: "/settings", labelKey: "nav.settings", Icon: SettingsIcon },
] as const;

export function SidepanelLayout() {
  const settings = useAppPreferences();
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const stars = useGitHubStars();

  if (!settings) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Spinner />
      </div>
    );
  }

  const isHome = pathname === "/";

  return (
    <div className="flex flex-col h-screen bg-background text-text overflow-hidden">
      <BrandHeader />

      <main className="flex-1 overflow-y-auto min-h-0">
        {isHome ? <SidepanelHome /> : <Outlet />}
      </main>

      {isHome && (
        <footer className="px-4 py-3 shrink-0 space-y-2">
          <p className="text-[11px] leading-snug text-text-secondary">{t("disclaimer.tos")}</p>
          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href={STARGAZERS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-text-secondary hover:text-text transition-colors"
            >
              <StarIcon className="w-3.5 h-3.5 text-warning" />
              {t("links.star")}
              {stars !== null && <span className="tabular-nums">{stars}</span>}
            </a>
            <a
              href={NEW_ISSUE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-text-secondary hover:text-text transition-colors"
            >
              <IssueIcon className="w-3.5 h-3.5" />
              {t("links.reportIssue")}
            </a>
          </div>
        </footer>
      )}

      <nav className="p-1.5 gap-1 border-t border-border bg-surface flex shrink-0">
        {NAV_ITEMS.map(({ path, labelKey, Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-1 py-2 rounded-lg transition-colors ${
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-text-secondary hover:text-text hover:bg-surface-secondary"
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[11px] font-medium leading-none">{t(labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
