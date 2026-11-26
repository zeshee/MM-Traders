# MM Traders ERP — Phase 1 Dashboard

Responsive browser-based dashboard for a mobile phone trading business. This repository currently contains a small, dependency-light Node.js static/API server and vanilla HTML, CSS, and JavaScript frontend.

## Run locally

1. Install Node.js 18 or newer.
2. In the project folder run `npm install` once.
3. Run `npm start` (or `node index.js`).
4. Open http://localhost:3000.

The server binds to `0.0.0.0` for local network access. Other devices on the same network can open `http://YOUR-COMPUTER-LAN-IP:3000` (firewall access may need to be allowed). The app's **Download project ZIP** link downloads a fresh ZIP of source files. Do not expose this development server directly to the public internet.

## Current integration status

The repository had no database, migrations, authentication, user-role implementation, router, frontend framework, CSS framework, or dashboard API when Phase 1 started. The existing app was a static Node HTTP server and a vanilla frontend. Phase 1 adds a read-only dashboard JSON endpoint whose values are explicitly zero/empty and marked `empty-unconfigured`; it does not fabricate business figures or create sample records. Authentication/session API reports that auth is unconfigured. Search responds with an empty result until real business data is connected.

No database credentials or dependencies are required. No database schema changes were made. Dashboard data is prepared to consume real API response fields once a database and authorized backend are introduced. This starter is not an authenticated or production-secure accounting system.

## Phase 1 features

- Corporate navy sidebar with all requested sections, collapsed desktop state, and mobile drawer.
- Header with live local date/time, global-search UI, notification count, and profile dropdown.
- Welcome banner and four PKR KPI cards with honest empty values.
- Six-month sales/purchases chart with period selector.
- Empty-state recent activities, top-selling mobile phones, low-stock alerts, and business summary.
- Phase-scope placeholder pages and working dashboard/navigation shortcuts.
- ZIP download endpoint and mobile responsive layout.

## Documentation

See `DEVELOPMENT_PROGRESS.md` for audit findings, files, APIs, limitations, and testing; `CHANGELOG.md` records changes. No `DATABASE_SCHEMA.md` is included because there is no database and no schema changes.
