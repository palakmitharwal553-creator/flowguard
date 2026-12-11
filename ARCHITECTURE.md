# FlowGuard Architecture

FlowGuard is a single-page, client-side web application. One HTML file hosts five sections and a settings panel; vanilla JavaScript modules provide behavior; Chart.js draws charts; LocalStorage persists data.

## 1. Design Principles

- **One responsibility per file.** No duplicated or overlapping modules.
- **Single page.** `index.html` contains all sections; `app.js` shows one at a time. No extra HTML pages.
- **Config in one place.** Thresholds, rules and storage keys live in `config.js` only.
- **One door to storage.** Only `storage.js` touches LocalStorage.
- **Calculation separated from display.** `calculator.js` and `detector.js` do not touch the DOM.
- **No build step.** Classic script tags in a fixed order; open `index.html` directly or via any static server.
- **Chart.js via CDN** (decision recorded here; instructions go in `docs/SETUP.md`).

## 2. Directory Structure

```text
FlowGuard/
├── assets/
│   ├── icons/
│   │   └── .gitkeep
│   ├── images/
│   │   └── .gitkeep
│   └── logos/
│       └── .gitkeep
├── css/
│   ├── alerts.css
│   ├── charts.css
│   ├── components.css
│   ├── dashboard.css
│   ├── forms.css
│   ├── global.css
│   ├── layout.css
│   ├── responsive.css
│   └── sidebar.css
├── docs/
│   ├── FUTURE_ENHANCEMENTS.md
│   ├── MODULES.md
│   └── SETUP.md
├── js/
│   ├── core/
│   │   ├── config.js
│   │   └── storage.js
│   ├── modules/
│   │   ├── alerts.js
│   │   ├── analytics.js
│   │   ├── analyzer.js
│   │   ├── calculator.js
│   │   ├── dashboard.js
│   │   ├── detector.js
│   │   ├── reports.js
│   │   ├── settings.js
│   │   └── simulator.js
│   ├── utils/
│   │   ├── utils.js
│   │   └── validators.js
│   └── app.js
├── .gitignore
├── ARCHITECTURE.md
├── index.html
└── README.md
```

## 3. Data Flow

```text
User input -> validators -> analyzer/calculator -> storage (records)
storage -> detector (uses thresholds from settings/config) -> findings
findings -> alerts -> alert area + dashboard
storage -> analytics (daily/weekly/monthly) -> Chart.js charts
storage + calculator -> simulator -> estimated savings (never saved as real usage)
storage -> reports -> history table and summaries
```

## 4. Requirement Coverage

| Requirement | Where it is supported |
|---|---|
| Dashboard | `dashboard.js`, `dashboard.css` |
| Usage Analyzer | `analyzer.js`, `calculator.js`, `forms.css` |
| Waste Detector | `detector.js`, `alerts.js`, `alerts.css` |
| What-if Simulator | `simulator.js`, `calculator.js` |
| Reports & History | `reports.js`, `analytics.js` |
| Configurable thresholds | `config.js` (defaults), `settings.js` (editing), `storage.js` (persistence) |
| Historical usage records | `storage.js`, `reports.js` |
| Daily, weekly, monthly analytics | `analytics.js`, `charts.css` |
| Estimated water savings | `simulator.js`, `calculator.js` |
| Rule-based alerts | `detector.js`, `alerts.js` |
| Responsive desktop and mobile | `responsive.css`, `sidebar.css`, `layout.css` |

Styling for Analyzer, Detector, Simulator and Reports is composed from `forms.css`, `components.css`, `charts.css` and `alerts.css`, so no per-section stylesheet is needed beyond `dashboard.css`.

## 5. File-by-File Responsibilities

### Root Directory

| File | Responsibility |
|---|---|
| `index.html` | Single entry point. Hosts the app shell: sidebar, the five section containers (Dashboard, Usage Analyzer, Waste Detector, What-if Simulator, Reports & History), the settings panel, the alert area, and the ordered script and stylesheet references. |
| `README.md` | Project overview: purpose, features, technology stack, scope boundaries and links to the documentation. |
| `.gitignore` | Excludes OS, editor and log files from version control. |
| `ARCHITECTURE.md` | Full architecture documentation: structure, per-file responsibilities, data flow and design decisions. |

### Assets

| File | Responsibility |
|---|---|
| `assets/images/.gitkeep` | Keeps the folder in version control. Reserved for illustrations and UI imagery. |
| `assets/icons/.gitkeep` | Keeps the folder in version control. Reserved for favicon and UI icons. |
| `assets/logos/.gitkeep` | Keeps the folder in version control. Reserved for FlowGuard logo variants. |

### CSS (`css/`)

| File | Responsibility |
|---|---|
| `css/global.css` | Design tokens (colors, spacing, typography), CSS reset and base element styles shared by the whole app. |
| `css/layout.css` | Page shell and grid structure: app container, main content area, section containers and spacing. |
| `css/sidebar.css` | Sidebar and navigation styling, including active-link state and the mobile menu toggle. |
| `css/dashboard.css` | Dashboard-specific styling: summary cards, key metrics and quick-status widgets. |
| `css/forms.css` | Form controls: inputs, selects, sliders, labels, validation messages and the settings panel form. |
| `css/charts.css` | Chart containers, sizing, legends and analytics period-switcher (daily, weekly, monthly) styling. |
| `css/alerts.css` | Alert banners, toast notifications and severity levels (info, warning, critical). |
| `css/components.css` | Reusable UI components: buttons, cards, tables, badges, modals and empty-state blocks. |
| `css/responsive.css` | All media queries for tablet and mobile layouts. Loaded last so it can override other sheets. |

### JavaScript (`js/`)

| File | Responsibility |
|---|---|
| `js/app.js` | Application initialization. Loaded last. Boots every module in order, wires sidebar navigation and switches between the five sections. |
| `js/core/config.js` | Central constants: default thresholds, rule definitions, LocalStorage key names, usage categories, water-cost and unit settings. Single source of truth for configuration. |
| `js/core/storage.js` | LocalStorage data management. The only module allowed to read or write LocalStorage: usage records, settings, alerts and history. |
| `js/modules/dashboard.js` | Dashboard management. Gathers summary data from other modules and renders the overview cards, recent alerts and quick insights. |
| `js/modules/calculator.js` | Water consumption calculations: per-activity usage, daily and per-person totals, unit conversion and savings math. Pure calculation, no DOM. |
| `js/modules/analyzer.js` | Water usage analyzer (Usage Analyzer section). Handles usage entry, simulated usage generation, and the per-category usage breakdown. |
| `js/modules/detector.js` | Rule-based waste detection engine (Waste Detector section). Evaluates usage against configurable rules and thresholds and produces findings. |
| `js/modules/simulator.js` | What-if water-saving simulator. Applies hypothetical habit or fixture changes to current usage and estimates potential savings. |
| `js/modules/analytics.js` | Analytics and chart management. Aggregates records into daily, weekly and monthly views and creates, updates and destroys Chart.js charts. |
| `js/modules/alerts.js` | Alerts and notifications. Turns detector findings into rule-based alerts and manages display, dismissal and the alert log. |
| `js/modules/reports.js` | Reports and history (Reports & History section). Lists historical records, filters by date range, builds summaries and handles clearing or exporting history. |
| `js/modules/settings.js` | Settings and user preferences. Manages the settings panel: thresholds, household size, units and preference persistence. |
| `js/utils/utils.js` | Reusable helpers: date handling, number and unit formatting, DOM selection shortcuts, ID generation. |
| `js/utils/validators.js` | Input validation rules and error-message helpers used by every form in the app. |

### Documentation (`docs/`)

| File | Responsibility |
|---|---|
| `docs/MODULES.md` | Module-level responsibilities: what each module owns, what it may depend on, and what it must not do. Includes the script load order. |
| `docs/SETUP.md` | Placeholder for setup and run instructions. |
| `docs/FUTURE_ENHANCEMENTS.md` | Suggested post-launch improvements, kept out of the initial six-hour scope. |

## 6. Implementation Notes

All modules share one global namespace, `FG`, created in `config.js`. Each module attaches a single object to it (for example `FG.C` for the calculator), and `FG.refresh()` in `app.js` re-renders every section after any data change.

## 7. Suggested Build Order (about six hours)

1. `config.js`, `utils.js`, `validators.js`, `storage.js`
2. `global.css`, `layout.css`, `sidebar.css`, `components.css`, then `index.html` shell and `app.js` navigation
3. `calculator.js` and `analyzer.js` with `forms.css`
4. `detector.js` and `alerts.js` with `alerts.css`
5. `analytics.js` with `charts.css`, then `dashboard.js` with `dashboard.css`
6. `simulator.js`, `reports.js`, `settings.js`
7. `responsive.css`, testing, and filling in `docs/SETUP.md`
