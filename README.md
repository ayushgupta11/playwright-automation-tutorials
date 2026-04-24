# Playwright, Automation, MCPs, and Codex KT Monorepo

This repository is a knowledge-transfer workspace for explaining how Playwright fits into automation testing, how MCP-based browser tooling changes the way agents inspect applications, and how Codex can help convert exploration into repeatable automation assets.

It includes four runnable projects:

| Project | Focus | Link |
| --- | --- | --- |
| Project 1 | Playwright fundamentals on `wikipedia.org` | [Wikipedia Playwright Basics](./projects/wiki-playwright-basics/README.md) |
| Project 2 | React + Vite + Tailwind app with E2E automation, screenshots, video, trace, and reports | [React + Vite + Tailwind E2E Demo](./projects/react-vite-tailwind-e2e/README.md) |
| Project 3 | Playwright MCP with Codex, local demo target, prompt catalog, and setup guidance | [Playwright MCP With Codex](./projects/playwright-mcp-codex/README.md) |
| Project 4 | Advanced Playwright patterns: auth reuse, fixtures, route mocks, API tests, and multi-device config | [Playwright Advanced Features](./projects/playwright-advanced-features/README.md) |

## What These Tools Do

### Playwright

Playwright is an end-to-end automation framework used for browser testing, UI verification, API checks, reporting, traces, screenshots, video capture, network mocking, authentication reuse, and multi-browser/device execution.

### MCP

The Model Context Protocol gives AI tools a standard way to access external capabilities. In this repo, the relevant capability is browser automation through the Playwright MCP server.

### Codex

Codex helps with browser-driven exploration, locator discovery, debugging, test authoring, code updates, and documentation. The strongest pattern is not "let the agent click randomly" but "give the agent a deterministic target, an exact outcome, and then convert the working interaction into stable Playwright code."

## Quick Start

```bash
npm install
npm run install:browsers
```

Run a specific project:

```bash
npm run test:wiki
npm run test:react
npm run test:mcp
npm run test:advanced
```

Start the local demo apps directly:

```bash
npm run start:react
npm run start:mcp
npm run start:advanced
```

Open reports:

```bash
npm run report:wiki
npm run report:react
npm run report:mcp
npm run report:advanced
```

## Playwright Use Cases For Automation Testing

- automate smoke, regression, and critical business-path coverage
- validate form workflows, validation states, and user-visible content
- run API checks alongside browser tests
- capture screenshots, videos, traces, and HTML reports for debugging
- simulate backend conditions with network mocking
- reuse authenticated browser state instead of repeating login in every test
- execute the same suite across browsers and mobile device profiles
- keep tests readable with role-based, label-based, and web-first assertions

## Playwright Compared With Other Automation Tools

No automation tool is best for every scenario. For modern web application testing, Playwright is usually the strongest default in this repo because it combines browser automation, assertions, traces, network controls, and multi-browser execution in one stack.

| Tool | Strong fit | Why Playwright is often better for modern web app testing |
| --- | --- | --- |
| Selenium | mature WebDriver ecosystem, legacy-browser support, and large remote/grid setups | Playwright is usually quicker to stand up because browser management, test runner, tracing, screenshots, videos, and parallel execution are built in instead of being assembled from multiple layers |
| Cypress | frontend-focused developer workflow and in-browser debugging | Playwright is broader for end-to-end automation because it supports Chromium, Firefox, and WebKit from one API, handles multi-page and multi-context flows well, and avoids some Cypress architecture constraints around general-purpose browser automation |
| Puppeteer | browser scripting and Chrome-oriented automation | Playwright is more complete for testing because it adds a full test runner, assertions, trace viewer, cross-browser coverage, auth-state reuse, API testing, and richer reporting out of the box |

### Why Playwright Is Better For Most Teams

- one API covers Chromium, Firefox, WebKit, Chrome, Edge, and mobile emulation
- auto-waiting and web-first assertions reduce flaky timing code
- built-in traces, screenshots, videos, and HTML reports make failures easier to debug
- API testing, authentication reuse, and network mocking are part of the same toolchain
- Playwright also fits agent workflows well through Playwright MCP and the Playwright CLI

If the main need is legacy WebDriver compatibility, very customized Selenium Grid infrastructure, or native mobile app automation, another tool may still be the better fit. But for greenfield web UI automation, Playwright is usually the more productive choice.

## Where MCP And Codex Fit

- Use Playwright MCP when you want an agent to inspect and drive a live page quickly.
- Use Codex to reason over what the page exposes, recommend locator strategy, and help author or debug tests.
- Use normal Playwright test code when the behavior should become part of repeatable regression coverage.

The best loop for a KT session is:

1. Inspect a deterministic app with Playwright MCP.
2. Ask Codex to summarize the page and drive a small workflow.
3. Capture evidence such as screenshots or extracted UI state.
4. Promote the validated flow into a regular Playwright test.
5. Run the suite and inspect the report artifacts.

## Architecture Diagrams

### Repository Overview

```mermaid
flowchart TD
  Root[playwright-automation] --> P1[Project 1<br/>Wikipedia Basics]
  Root --> P2[Project 2<br/>React App + E2E Reporting]
  Root --> P3[Project 3<br/>Playwright MCP + Codex]
  Root --> P4[Project 4<br/>Advanced Playwright Patterns]
  P2 --> A1[Local React App]
  P3 --> A2[Local MCP Demo Site]
  P4 --> A3[Local Auth + API Demo Site]
```

### Playwright Automation Flow

```mermaid
flowchart LR
  Spec[Playwright spec] --> Runner[Test runner]
  Runner --> Browser[Browser context]
  Browser --> App[Target application]
  Runner --> Assertions[Web-first assertions]
  Assertions --> Result[Pass or fail]
  Result --> Report[HTML report]
  Result --> Artifacts[Screenshot / Video / Trace]
```

### Codex + MCP + Playwright Flow

```mermaid
flowchart LR
  User[User prompt] --> Codex[Codex]
  Codex --> MCP[MCP client layer]
  MCP --> PWMCP[Playwright MCP server]
  PWMCP --> Browser[Browser session]
  Browser --> Target[Target web app]
  Target --> Snapshot[Accessibility snapshots / screenshots / extracted state]
  Snapshot --> Codex
  Codex --> Advice[Findings / prompts / generated tests]
```

### Failure Reporting Pipeline

```mermaid
flowchart TD
  Failure[Test fails] --> Shot[Screenshot]
  Failure --> Vid[Video]
  Failure --> Trace[Trace file]
  Failure --> Html[HTML report entry]
  Shot --> Html
  Vid --> Html
  Trace --> Html
  Html --> Debug[Root-cause debugging]
```

## Recommended KT Session Flow

1. Start with Project 1 to explain the Playwright mental model on a familiar public site.
2. Move to Project 2 to show why local deterministic apps are better for serious automation and artifact-driven debugging.
3. Use Project 3 to demonstrate how Playwright MCP and Codex can inspect and drive a browser session before writing tests.
4. Finish with Project 4 to show the patterns teams adopt as their automation stack matures.

## What Each Project Gives You

### Project 1: Wikipedia Basics

- easy first demo for locators, controls, navigation, and assertions
- useful for showing how to avoid brittle waits

### Project 2: React App + E2E Reporting

- realistic local UI for success, validation, and simulated failure paths
- best project for screenshots, retained videos, traces, and HTML reporting

### Project 3: Playwright MCP + Codex

- hands-on demo for connecting Codex to Playwright MCP
- includes a prompt catalog and a local page designed for agent-friendly inspection

### Project 4: Advanced Playwright Features

- setup projects, storage-state reuse, fixtures, route mocks, API tests, and multi-device execution
- best project for explaining how a production-oriented suite is structured

## Suggested Talking Points For The KT

- why locator quality matters more than raw test count
- why deterministic local apps beat flaky public apps for serious regression coverage
- how MCP-based exploration accelerates discovery but does not replace stable test code
- how screenshots, traces, videos, and reports reduce debugging time
- when to use full-stack testing versus mocked or API-level validation

## Source References

- Playwright docs: `https://playwright.dev/`
- Playwright auto-waiting docs: `https://playwright.dev/docs/actionability`
- Playwright browser support docs: `https://playwright.dev/docs/browsers`
- Playwright API testing docs: `https://playwright.dev/docs/api-testing`
- Cypress trade-offs docs: `https://docs.cypress.io/app/references/trade-offs`
- Selenium WebDriver docs: `https://www.selenium.dev/projects/`
- Selenium Grid docs: `https://www.selenium.dev/documentation/grid/getting_started/`
- Puppeteer supported browsers docs: `https://pptr.dev/supported-browsers`
- Playwright MCP docs: `https://playwright.dev/docs/getting-started-mcp`
- OpenAI Codex MCP docs: `https://developers.openai.com/codex/mcp`
- OpenAI Codex prompting guide: `https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide`

The `codex mcp add` command shape used in Project 3 was also verified locally in this environment on April 23, 2026 with `codex mcp add --help`.
