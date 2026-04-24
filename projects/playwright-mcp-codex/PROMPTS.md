# Codex Prompt Catalog For Playwright MCP

Use these prompts after you have connected the Playwright MCP server in Codex and started the local demo app.

## Explore The Page

```text
Use Playwright MCP to open http://127.0.0.1:4301 and summarize the page structure, the main form controls, and the current queue counts.
```

## Drive A Small Workflow

```text
Use Playwright MCP to open http://127.0.0.1:4301, add a task named "Record trace walkthrough" with blocker priority and owner "Ayush Gupta", then tell me how the blocker count changed.
```

## Capture Evidence

```text
Use Playwright MCP to open http://127.0.0.1:4301, filter the queue to "Ready for demo", and capture a screenshot of the visible task list.
```

## Move From Exploration To Test Authoring

```text
Inspect http://127.0.0.1:4301 with Playwright MCP, identify stable accessible locators, and then write a Playwright test for adding a blocker task without using brittle selectors.
```

## Debugging-Oriented Prompt

```text
Use Playwright MCP to open http://127.0.0.1:4301 and return only the accessible names and roles for the task form controls so I can verify my locator strategy.
```

