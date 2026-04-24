# Playwright MCP With Codex

This project shows how to connect Playwright MCP to Codex and then use the agent against a deterministic local web app. The goal is to teach the right operating model: use MCP for fast inspection and interaction, then convert the validated flow into stable Playwright automation.

## What This Project Demonstrates

- connecting the Playwright MCP server to Codex
- using a controlled local app as the demo target
- prompting Codex with specific outcomes instead of vague browser tasks
- capturing screenshots and inspecting accessible page structure through MCP
- converting an MCP-assisted exploration into regular Playwright tests

## Project Structure

```text
playwright-mcp-codex/
├── PROMPTS.md
├── README.md
├── demo/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── package.json
├── playwright.config.ts
├── server.mjs
├── tests/
│   └── mcp-guided-demo.spec.ts
└── tsconfig.json
```

## Start The Demo App

From the repository root:

```bash
npm install
npm run install:browsers
npm run start:mcp
```

Or from this folder:

```bash
cd projects/playwright-mcp-codex
npm run demo
```

The app runs at `http://127.0.0.1:4301`.

## Connect Playwright MCP To Codex

The exact Codex CLI syntax below was verified locally in this environment on April 23, 2026 with `codex mcp add --help`:

```bash
codex mcp add playwright -- npx @playwright/mcp@latest
```

Check the registration:

```bash
codex mcp list
```

Then start Codex in this repository and give it the local URL:

```bash
codex
```

Use [PROMPTS.md](./PROMPTS.md) for ready-made demo prompts.

## Run The Included Playwright Tests

```bash
npm run test:mcp
```

Run the tests in headed mode from the project folder:

```bash
cd projects/playwright-mcp-codex
npm run test:headed
```

Open the HTML report:

```bash
npm run report:mcp
```

## Best Implementation Standards

- Start with a deterministic local target before pointing Codex at a production-like system.
- Give Codex the exact URL, intent, and expected outcome in the prompt.
- Ask for extracted state, screenshots, or locator recommendations instead of vague "check this page" requests.
- Use MCP for exploration, evidence capture, and debugging; use Playwright tests for repeatable regression coverage.
- Prefer accessible controls and labels in the target app so both humans and agents can interact with it cleanly.
- Keep secrets, real accounts, and destructive flows out of KT demos.
- Use isolated browser state when repeatability matters more than convenience.

## Suggested KT Flow

1. Start the local app and show the queue before any agent interaction.
2. Connect Playwright MCP to Codex with the CLI command above.
3. Run one exploration prompt, one interaction prompt, and one screenshot prompt from `PROMPTS.md`.
4. Show the equivalent behavior already codified in `tests/mcp-guided-demo.spec.ts`.
5. Close by explaining when to stay in MCP-driven exploration and when to promote behavior into the test suite.

## Source Notes

- Playwright MCP setup, accessibility snapshots, screenshots, and configuration options: `https://playwright.dev/docs/getting-started-mcp`
- Codex MCP support and related product documentation: `https://developers.openai.com/codex/mcp`
