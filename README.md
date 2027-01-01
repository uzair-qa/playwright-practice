# Playwright + TypeScript Test Framework

UI, API and hybrid tests for the demo e-commerce site [practicesoftwaretesting.com](https://practicesoftwaretesting.com), built with Playwright and TypeScript using the Page Object Model and custom fixtures.

## Tech stack
- Playwright Test (runner, assertions, HTML report, trace viewer)
- TypeScript
- ESLint with typescript-eslint (`no-floating-promises` catches a missing `await`)
- Browsers: Chromium, Firefox, WebKit

## Folder structure
```
pages/      Page objects: locators + actions for each page (HomePage, SearchResultPage, ProductPage, ContactPage) and shared components (Header)
fixtures/   Custom fixtures (test.extend) that create page objects and inject them into tests
data/       Test data (search terms and expected products), kept out of tests and page objects
models/     Small TypeScript classes used in tests
tests/      Spec files
```

## Environment setup
Settings are read from a `.env.<name>` file. These files are not committed, so create one after cloning:

```bash
cp .env.example .env.prod
```

Tests run on `prod` by default. To use another environment, create its file (for example `.env.bugs`) with its own `BASE_URL` and `API_URL`, then set `TEST_ENV`:

```bash
npx playwright test                  # uses .env.prod
TEST_ENV=bugs npx playwright test    # uses .env.bugs (Bash)
```

## How to run
```bash
npm install
npx playwright install

npm test                # all tests, all browsers
npm run test:smoke      # only tests tagged @smoke
npm run test:chromium   # only Chromium
npm run lint            # ESLint
npx playwright show-report
```

## What's covered
- **UI:** search, cart, product page, contact page, category filters, sorting
- **API:** `request` fixture, status + response body checks
- **Hybrid:** get data from the API, then verify it in the UI
- **Login reuse:** a `setup` project logs in once and saves the session with `storageState`; tests that need a logged-in user load it
- **Network mocking:** `page.route` with fake responses
- **Browser features:** dialogs (alert/confirm/prompt), iframes, new tabs, file upload
- **Data-driven tests:** one test body run over a data set
- **Tags:** `@smoke` with `--grep`

## Design decisions
- **Page Object Model:** locators live in one place, so a UI change means one fix, not many. Page objects hold no assertions and import no test data; tests decide what to check.
- **Custom fixtures instead of `new Page()` in every test:** tests ask for `homePage` or `searchResultPage` and get a ready object, with less setup repeated in each test.
- **Web-first assertions only** (`toBeVisible`, `toHaveText`, `toHaveCount`): they auto-retry, so there is no `waitForTimeout`.
- **ESLint `no-floating-promises`:** a missing `await` fails the lint instead of causing a false pass.
- **`baseURL` from the environment file:** tests use `goto('/')`, so switching environments means changing `TEST_ENV`, not the tests.

## Known issues
- `tests/api.spec.ts > Hammer test` is flaky because of the demo site: its UI search sometimes returns "0 products found", and the API is sometimes unreachable. This was confirmed with the error-context snapshot and with a `--workers=1` rerun, so it is not a locator or parallel-run issue. It's kept visible rather than hidden with retries.

## Next steps
- GitHub Actions CI (smoke on pull request, nightly full run)
