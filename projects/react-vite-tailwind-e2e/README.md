# React + Vite + Tailwind E2E Demo

This project contains a small React app called `Orbit QA Command Deck` and a Playwright suite that demonstrates the reporting features most teams care about in real automation work: screenshots, videos, traces, and the HTML report.

## What This Project Demonstrates

- building a deterministic local demo target with React, Vite, and Tailwind
- validating a success flow with stable assertions
- testing accessible validation errors
- simulating a predictable service failure for debugging practice
- capturing a manual screenshot from the test
- retaining failure-time videos, traces, and screenshots
- generating the Playwright HTML report

## Project Structure

```text
react-vite-tailwind-e2e/
├── README.md
├── index.html
├── package.json
├── playwright.config.ts
├── postcss.config.cjs
├── src/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tailwind.config.ts
├── tests/
│   ├── app.e2e.spec.ts
│   └── reporting-demo.spec.ts
├── tsconfig.json
└── vite.config.ts
```

## Run The App And Tests

From the repository root:

```bash
npm install
npm run install:browsers
npm run test:react
```

Start the app in development mode:

```bash
npm run start:react
```

Run the suite in headed mode:

```bash
cd projects/react-vite-tailwind-e2e
npm run test:headed
```

Run the intentional failure demo that produces debugging artifacts:

```bash
npm run test:react:failure-demo
```

Open the HTML report:

```bash
npm run report:react
```

## Test Scenarios

- `app.e2e.spec.ts`
  - success flow with a saved screenshot
  - validation errors for missing required fields
  - deterministic simulated outage with UI-level error assertions
- `reporting-demo.spec.ts`
  - intentionally failing scenario used to generate screenshot, trace, video, and report evidence

## Artifact Strategy

The Playwright config is intentionally tuned for demos:

- `screenshot: "only-on-failure"` captures the final failing UI state
- `video: "retain-on-failure"` keeps failure recordings without retaining every passing run
- `trace: "retain-on-failure"` makes the trace viewer useful during KT debugging
- the success test also calls `page.screenshot()` explicitly so you can show controlled capture on a passing flow

## What To Show In A KT Session

- how a local demo app gives you deterministic automation
- how validation and error scenarios should be first-class automation targets
- where screenshots, traces, videos, and HTML reports appear after a failure
- how to read the report and move from the failure summary into the underlying artifacts
