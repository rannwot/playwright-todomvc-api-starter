# playwright-todomvc-api-starter

A small, runnable Playwright + TypeScript starter for QA automation practice. It covers UI checks, API checks, data-driven cases, reusable fixtures, HTML reporting, local SQLite validation, and CI config.

This is a personal starter project. It does not describe client work, production systems, or third-party endorsements.

## What this project demonstrates

- Playwright Test with TypeScript
- Page Object Model for the TodoMVC UI
- UI tests against the public demo at [https://demo.playwright.dev/todomvc](https://demo.playwright.dev/todomvc)
- API tests against the public demo at [https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)
- Positive and negative scenarios
- Data-driven tests loaded from JSON files in `data/`
- Shared fixtures in `tests/fixtures.ts`
- Separate Playwright projects for UI, API, and database checks
- HTML reports
- Local SQLite validation with Node's built-in `node:sqlite` module
- A GitHub Actions workflow, plus Origin CI notes because those hosts do not share the same config format

## Requirements

- Node.js 24 or newer (`node:sqlite` is used without an extra native package)
- npm

## Setup

```bash
npm ci
npx playwright install --with-deps chromium
```

On a machine that already has Chromium libraries, `npx playwright install chromium` is enough.

Optional environment overrides:

| Variable | Default | Purpose |
| --- | --- | --- |
| `UI_BASE_URL` | `https://demo.playwright.dev` | TodoMVC host |
| `TODO_PATH` | `/todomvc/` | TodoMVC path |
| `API_BASE_URL` | `https://jsonplaceholder.typicode.com` | Public API host |

## How to run

```bash
npm test                 # UI + API + SQLite
npm run test:ui          # Chromium UI project
npm run test:api         # API project, no browser
npm run test:db          # local SQLite project, no browser
npm run test:headed      # UI project with a visible browser
npm run typecheck
npm run report           # open the last HTML report
```

The HTML report is written to `playwright-report/`. Open `playwright-report/index.html` after a run, or use `npm run report`.

## Layout

```text
src/pages/todo-page.ts              Page object for TodoMVC
src/api/json-placeholder-client.ts  Thin API client
src/db/local-sqlite.ts              In-memory SQLite helper
tests/fixtures.ts                   Shared Playwright fixtures
tests/ui/todo.spec.ts               UI positive, negative, and data-driven cases
tests/api/posts.spec.ts             API positive, negative, and data-driven cases
tests/db/sqlite.spec.ts             Local SQL validation examples
data/                               JSON tables for data-driven tests
sql/                                Local schema and seed data
playwright.config.ts                Projects, retries, reporters, base URL
.github/workflows/playwright.yml    GitHub Actions workflow
origin.ci.ts                        Origin CI job for this host
docs/                               CI notes, sample run summary, screenshot
```

## Public demo limits

JSONPlaceholder is a fake REST API. `POST`, `PUT`, and `DELETE` return success responses, but they do not persist. A created post id such as `101` still returns `404` on a later `GET`. The API tests assert that public contract and do not treat the service as a real backend.

The SQLite examples use an in-memory database created from `sql/schema.sql` and `sql/seed.sql`. They show query, join, uniqueness, and foreign-key checks. They do not connect to a production database.

## Sample report notes

After `npm test`, Playwright writes:

- a terminal list of passed and failed cases
- `playwright-report/index.html` with project names, timings, and traces for retried failures

A sample execution summary from a local run is in [docs/execution-summary.md](docs/execution-summary.md). A screenshot of that HTML report is in [docs/screenshots/html-report.png](docs/screenshots/html-report.png).

## CI

GitHub Actions workflow: `.github/workflows/playwright.yml`.

Origin CI is different: Origin reads `origin.ci.ts`, not GitHub Actions YAML. Details are in [docs/ci.md](docs/ci.md).

GitHub Actions will not run until this code is on a GitHub repository. On Origin, checks come from `origin.ci.ts` after a push or pull request.

## Scope

This is a one-day starter: enough structure to run, read, and extend. It is not a full enterprise framework, and it does not include authentication against private systems.
