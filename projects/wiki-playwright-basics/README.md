# Wikipedia Playwright Basics

This project is the smallest possible external-site Playwright demo in the monorepo. It uses `wikipedia.org` to teach how to write readable, stable browser tests with good locator choices and Playwright's auto-waiting behavior.

## What This Project Demonstrates

- launching and navigating with `page.goto()`
- using accessible locators such as `getByLabel()` and `getByRole()`
- working with form controls through `fill()`, `click()`, `keyboard.press()`, and `selectOption()`
- validating outcomes with `expect()` instead of hard-coded sleeps
- generating HTML reports plus failure screenshots, traces, and videos

## Project Structure

```text
wiki-playwright-basics/
├── README.md
├── package.json
├── playwright.config.ts
├── tests/
│   └── wikipedia.spec.ts
└── tsconfig.json
```

## Why This Is A Good KT Demo

- Wikipedia is familiar, public, and easy to explain in a session.
- The tests intentionally prefer resilient, user-facing locators.
- Each test highlights a different Playwright control pattern without becoming overly complex.
- The code avoids anti-patterns like arbitrary `waitForTimeout()` calls.

## Run The Project

From the repository root:

```bash
npm install
npm run install:browsers
npm run test:wiki
```

Run it in headed mode for a live walkthrough:

```bash
npm run test:wiki:headed
```

Open the Playwright HTML report:

```bash
npm run report:wiki
```

You can also work locally inside this folder:

```bash
cd projects/wiki-playwright-basics
npm run test
```

## Wise Playwright Usage Notes

- Prefer `getByRole()` and `getByLabel()` before CSS selectors.
- Use `selectOption()` for dropdowns instead of manually clicking option markup.
- Let Playwright auto-wait for actionable elements and expected states.
- Assert the user-visible result after every meaningful action.
- Keep public-site tests small because upstream content can change.

## Expected Output

After a run, Playwright will create:

- `playwright-report/` for the HTML report
- `test-results/` for failure-time artifacts such as screenshots, trace files, and videos

## Suggested KT Talking Points

- Why locator strategy matters more than test length
- How Playwright's implicit waiting reduces flakiness
- When to automate against public sites versus a controlled demo app
