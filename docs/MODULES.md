# Module Responsibilities

Each module owns one concern. Modules communicate through the public functions of the module they depend on, never by touching another module's internals or DOM.

## Load Order

Scripts are loaded as classic script tags, in the order below, at the end of `index.html`. This avoids the browser restrictions that ES module imports face when a page is opened directly from disk, which keeps setup beginner-friendly. Chart.js is loaded before all application scripts.

1. `js/core/config.js`
2. `js/utils/utils.js`
3. `js/utils/validators.js`
4. `js/core/storage.js`
5. `js/modules/calculator.js`
6. `js/modules/analyzer.js`
7. `js/modules/detector.js`
8. `js/modules/alerts.js`
9. `js/modules/simulator.js`
10. `js/modules/analytics.js`
11. `js/modules/reports.js`
12. `js/modules/settings.js`
13. `js/modules/dashboard.js`
14. `js/app.js`

## Module Table

| Module | Owns | May depend on | Must not |
|---|---|---|---|
| config | Constants, default thresholds, rule definitions, storage keys | nothing | Contain logic or touch the DOM |
| utils | Formatting and date/DOM helpers | config | Hold application state |
| validators | Validation rules | utils, config | Write to storage |
| storage | All LocalStorage reads and writes | config, utils | Touch the DOM or calculate |
| calculator | Consumption and savings math | config, utils | Touch the DOM or storage |
| analyzer | Usage entry, simulated data, usage breakdown | calculator, validators, storage, utils | Decide what counts as waste |
| detector | Rule evaluation, waste findings | calculator, storage, config | Display anything |
| alerts | Alert creation, display and dismissal | detector output, storage, utils | Evaluate rules |
| simulator | What-if scenarios and savings estimates | calculator, storage, config | Modify real stored records |
| analytics | Daily/weekly/monthly aggregation, Chart.js lifecycle | storage, calculator, utils | Evaluate waste rules |
| reports | History listing, filtering, summaries | storage, analytics, utils | Create new usage records |
| settings | Preference and threshold forms | storage, validators, config | Apply thresholds itself (detector reads them) |
| dashboard | Overview composition | analyzer, detector, alerts, analytics, calculator | Duplicate calculations |
| app | Startup and section navigation | all modules | Contain business logic |

## Section-to-Module Mapping

| Section | Primary modules |
|---|---|
| Dashboard | dashboard, analytics, alerts |
| Usage Analyzer | analyzer, calculator, validators |
| Waste Detector | detector, alerts |
| What-if Simulator | simulator, calculator |
| Reports & History | reports, analytics |
| Settings panel (supporting) | settings |
