# Playwright Advanced Features

This project collects the Playwright patterns teams usually adopt after the basics are working: setup projects for authentication, shared fixtures, route mocking, API testing, multi-project execution, tags, retries, and trace-based debugging.

## What This Project Demonstrates

- project dependencies with a dedicated auth setup flow
- storage-state reuse for authenticated UI tests
- reusable fixtures to keep UI specs lean
- route mocking for deterministic UI behavior
- API assertions alongside browser automation
- multiple execution targets through desktop and mobile projects
- tagged scenarios and trace-on-retry configuration

## Project Structure

```text
playwright-advanced-features/
├── README.md
├── package.json
├── playwright.config.ts
├── server.mjs
├── tests/
│   ├── api.spec.ts
│   ├── auth.setup.ts
│   ├── dashboard.spec.ts
│   └── fixtures.ts
├── tsconfig.json
└── ui/
    ├── app.js
    ├── dashboard.html
    ├── login.html
    └── styles.css
```

## Run The Project

From the repository root:

```bash
npm install
npm run install:browsers
npm run test:advanced
```

Start the local demo app on its own:

```bash
npm run start:advanced
```

Run the project in headed mode from its folder:

```bash
cd projects/playwright-advanced-features
npm run test:headed
```

Open the HTML report:

```bash
npm run report:advanced
```

## Feature Map

- `auth.setup.ts`
  - signs into the demo app once and stores authenticated browser state
- `fixtures.ts`
  - defines a small `DashboardPage` fixture for readable UI tests
- `dashboard.spec.ts`
  - shows storage-state reuse and route mocking
- `api.spec.ts`
  - verifies the demo API directly through Playwright's request context
- `playwright.config.ts`
  - wires up retries, trace-on-retry, multi-browser/device projects, and project dependencies

## Why This Matters In Real Teams

- Setup projects reduce repeated login steps across the suite.
- Fixtures let you centralize page navigation and shared expectations.
- Route mocking is useful when backend instability would otherwise block UI verification.
- API tests fill gaps where UI-only checks are too slow or indirect.
- Multiple projects expose desktop and mobile regressions from one config.

## Suggested KT Talking Points

- why storage-state reuse is cleaner than logging in inside every test
- how to decide between route mocking and full-stack testing
- where fixtures help versus where they become over-abstraction
- how traces become more valuable once retries and project-based execution are in place
