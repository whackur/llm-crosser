# src/components/ — UI Layer

React components grouped by feature domain. No direct `chrome.*` access — go through hooks or lib.

## STRUCTURE

```
components/
├── grid/       # GridToolbar, IframeGrid (layouts), IframeWrapper (one site), ActiveSitesBar, LayoutIcons
├── history/    # HistorySearchCard, ExportHistoryList
├── layout/     # AppLayout (batch-search shell)
├── query/      # QueryInputBar (composer), FileUploadButton
├── settings/   # SettingsSection, SiteToggleList, ThemeSelector, LanguageSelector, PromptTemplateEditor, TemplateForm, TemplateListItem
├── share/      # SharePopup (export dialog)
├── sidepanel/  # SidepanelLayout, SidepanelHome, ViralExampleCard
└── ui/         # BrandHeader, Icons, SiteBadge, Spinner, TemplateChip
```

## FEATURE OWNERSHIP

| Group        | Owns                                                         | Consumes                                                         |
| ------------ | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| `grid/`      | iframe layout, loading states, postMessage dispatch          | `useSiteConfig`                                                  |
| `history/`   | export history list display                                  | `useExportHistory`                                               |
| `layout/`    | app shell, sidebar collapse, float placeholder               | `useSettings`, `useTheme`, `useFloatMode`, `<Outlet>`            |
| `query/`     | text input, file input, template selection                   | `useSettings` (templates), parent `onSend`                       |
| `settings/`  | all settings UI forms + site toggles                         | `useSettings`, `useSiteConfig`                                   |
| `sidepanel/` | side panel shell, quick query, float control, viral examples | `useSettings`, `useFloatMode`, `useSiteConfig`, `viral-examples` |
| `share/`     | Markdown export, Save to History, URL copy                   | `useConversationShare` (extraction results)                      |
| `ui/`        | reusable primitives (errors, icons)                          | nothing — zero dependencies                                      |

## WHERE TO LOOK

| Task                       | File                                                | Notes                                                        |
| -------------------------- | --------------------------------------------------- | ------------------------------------------------------------ |
| Change grid column count   | `grid/IframeGrid.tsx`                               | `side-by-side`: flex-row equal widths; `grid`: CSS grid cols |
| Fix iframe loading overlay | `grid/IframeWrapper.tsx`                            | Status: `idle`/`loading`/`ready`/`error`                     |
| Toggle sites visually      | `grid/ActiveSitesBar.tsx`                           | Favicon-based; used in both sidepanel and potentially main   |
| Change theme/language sync | `hooks/useAppPreferences.ts`                        | Used by both layouts                                         |
| Side panel layout          | `sidepanel/SidepanelLayout.tsx`                     | Bottom tab nav; shares Settings/History pages with main      |
| Side panel quick query     | `sidepanel/SidepanelHome.tsx`                       | Sends `DETACH_BATCH_SEARCH` to background with query         |
| Change template form       | `settings/TemplateForm.tsx`                         | Validation uses `lib/query-template.ts`                      |
| Change export format       | `lib/markdown-export.ts`, `lib/html-to-markdown.ts` | Copy/download and Markdown conversion                        |
| Viral comparison examples  | `sidepanel/ViralExampleCard.tsx`                    | Random query card; triggers `DETACH_BATCH_SEARCH` on click   |
| Add new icon               | `ui/Icons.tsx`                                      | Add SVG component; export named                              |

## CONVENTIONS

- Tailwind v4 utility classes only. Theme vars (`bg-surface`, `text-text`, `border-border`) from `globals.css @theme`.
- One component per file. File name = component name.
- No `chrome.*` or `browser.*` imports — use hooks.
- Props typed inline (not separate interface file) unless shared across components.

## ANTI-PATTERNS

- **Never import from `src/lib/` directly** — go through hooks.
- **Never put business logic in components** — extract to lib or hook.
- **`Icons.tsx` at 207 LOC** — exempt (static SVG only). Do not add stateful logic.
- **Side panel pages are shared** — `sidepanel/main.tsx` imports `SettingsPage`/`HistoryPage` from `src/pages/`. Never duplicate.
