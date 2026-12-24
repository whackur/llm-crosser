# src/ — React Application Layer

The React SPA that powers the batch-search dashboard. Renders inside `entrypoints/batch-search/`.

## STRUCTURE

```
src/
├── mount-extension-app.tsx  # Shared React root and routes for both extension pages
├── components/              # UI grouped by feature (see components/AGENTS.md)
├── hooks/                   # React state bridge (see hooks/AGENTS.md)
├── i18n/                    # i18next config + 7 locale JSONs (en/ko/ja/zh/pt/ru/fr)
├── lib/                     # Framework-agnostic logic (see lib/AGENTS.md)
├── pages/                   # BatchSearchPage, SettingsPage, HistoryPage (see pages/AGENTS.md)
├── styles/globals.css       # Tailwind v4 @theme tokens and 6 themes
└── types/                   # Domain interfaces, re-exported via index.ts
```

## DATA FLOW

```
Pages (orchestrate) → Components (render) → Hooks (state) → Lib (logic) → Types (contracts)
```

- **Pages** compose components and wire hooks. They own route-level state.
- **Components** receive props + call hooks. No direct chrome API access.
- **Hooks** wrap `chrome.storage` and `browser.runtime` behind React-friendly APIs.
- **Lib** contains pure functions and side-effect handlers. No React imports.
- **Types** are consumed everywhere. Changed via `types/` → re-exported from `types/index.ts`.

## WHERE TO LOOK

| Task                       | File(s)                                                                     | Notes                                                             |
| -------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Add a new component        | `components/{feature}/NewComponent.tsx`                                     | One file per component, Tailwind classes                          |
| Change grid behavior       | `components/grid/IframeGrid.tsx`                                            | `side-by-side` (flex-row) vs `grid` (CSS grid)                    |
| Add settings field         | `types/settings.ts` → `lib/constants.ts` → `hooks/useSettings.ts`           | Update type, default in constants, then hook                      |
| Change theme               | `styles/globals.css` @theme block + `[data-theme]` selectors                | CSS vars: `--color-*`, `--spacing-*`, `--radius-*`                |
| Reset / New Chat           | `components/grid/GridToolbar.tsx` + `pages/BatchSearchPage.tsx`             | `/?reset=true` param → resetKey counter → iframe remount          |
| Add translation key        | `i18n/locales/*.json` (all 7) + `types/i18n.ts`                             | Key must exist in all locales                                     |
| Add automation action      | `lib/step-actions.ts` + `lib/input-actions.ts` or `lib/keyboard-actions.ts` | Router in step-actions, impl in input/keyboard                    |
| Find elements (Shadow DOM) | `lib/element-finder.ts`                                                     | Pierces shadow roots recursively                                  |
| Wire new message type      | `types/messaging.ts` → `background.ts`                                      | Add type to union, add case to background switch                  |
| Capture conversation URLs  | `lib/conversation-url-capture.ts`                                           | Single export `startConversationUrlCapture()`; returns cleanup fn |
| Float window state         | `lib/float-state.ts` → `hooks/useFloatMode.ts`                              | State in `chrome.storage`; hook provides reactive access          |
| Export history             | `lib/history-stores.ts` → `hooks/useExportHistory.ts`                       | Storage key `llm-crosser-export-history`; optimistic updates      |
| Side panel UI              | `components/sidepanel/`                                                     | Reuses `SettingsPage`/`HistoryPage`; own `SidepanelHome`          |
| Viral comparison examples  | `lib/viral-examples/` + `components/sidepanel/ViralExampleCard.tsx`         | 100 queries, 8 categories; triggers `DETACH_BATCH_SEARCH`         |

## CONVENTIONS

- **Styling**: Tailwind v4 utility classes only. Theme vars from `globals.css` @theme. Classes like `bg-surface`, `text-text`, `border-border` reference CSS custom properties directly.
- **State**: No Redux/Zustand. Settings via `useSettings` hook (chrome.storage.local + onChanged listener). Local state via `useState`/`useReducer`.
- **Routing**: `createHashRouter` in `entrypoints/batch-search/main.tsx`. Hash-based because extension pages don't support History API.
- **Imports**: Path alias `@/*` maps to project root. e.g., `@/src/components/...`.

## ANTI-PATTERNS

- **Never import `chrome.*` directly in components** — go through hooks or lib.
- **Never add routes here** — routes live in `entrypoints/batch-search/main.tsx`.
