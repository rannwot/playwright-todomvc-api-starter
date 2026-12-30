# Sample execution summary

Local run on 30 Dec 2026, 12:49 AM Cairo time (EET).

Command:

```bash
npm test
```

Result:

```text
Running 32 tests using 2 workers

  10 UI tests passed   [ui-chromium]
  14 API tests passed  [api]
   8 SQLite tests passed [db]

  32 passed (18.6s)
```

Projects:

- `ui-chromium`: TodoMVC checks against `https://demo.playwright.dev/todomvc/`
- `api`: JSONPlaceholder checks against `https://jsonplaceholder.typicode.com`
- `db`: in-memory SQLite checks from `sql/schema.sql` and `sql/seed.sql`

HTML report: after `npm test`, open `playwright-report/index.html` or run `npm run report`. The generated report folder is gitignored.

Screenshot of the passing HTML report:

![Playwright HTML report showing 32 passed tests](screenshots/html-report.png)

The report header in the screenshot uses the runner clock. This sample run recorded 32 passed, 0 failed, 0 flaky, and 0 skipped.
