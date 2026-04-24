# Repository Guidelines

## Project Structure & Module Organization
This repository is an npm workspace monorepo for Playwright knowledge-transfer demos. Shared tooling lives at the root in `package.json` and `tsconfig.base.json`. The main workspaces are:

- `projects/wiki-playwright-basics`: public-site Playwright fundamentals.
- `projects/react-vite-tailwind-e2e`: React + Vite + Tailwind app in `src/` with E2E specs in `tests/`.
- `projects/playwright-mcp-codex`: MCP demo app and tests.
- `projects/playwright-advanced-features`: advanced patterns, fixtures, auth setup, and local UI assets in `ui/`.

Keep new specs inside the relevant workspace `tests/` directory. Generated artifacts belong in ignored folders such as `playwright-report/`, `test-results/`, and `playwright/.auth/`.

## Build, Test, and Development Commands
Use Node `>=18.18.0`.

- `npm install`: install root and workspace dependencies.
- `npm run install:browsers`: install Playwright browsers.
- `npm run test:all`: run all workspace suites from the root.
- `npm run test:react`, `npm run test:mcp`, `npm run test:advanced`, `npm run test:wiki`: run one workspace suite.
- `npm run start:react`, `npm run start:mcp`, `npm run start:advanced`: start local demo apps.
- `npm run report:react` (or `:wiki`, `:mcp`, `:advanced`): open the HTML report.
- `npm run build --workspace @kt/react-vite-tailwind-e2e`: build the React app.

## Coding Style & Naming Conventions
TypeScript is `strict`; keep code typed and prefer small helpers over inline repetition. Match the existing style: ES modules, `const` by default, semicolons, and 2-space indentation. Use descriptive Playwright names such as `test.describe("Wikipedia basics", ...)`.

Name specs `*.spec.ts`. Reserve setup-style names like `auth.setup.ts` for Playwright project dependencies, and keep reusable helpers in files like `fixtures.ts`.

## Testing Guidelines
Each workspace owns its `playwright.config.ts`; do not share assumptions across projects without updating that config. Prefer resilient locators (`getByRole`, `getByLabel`, `getByTestId`) and web-first assertions. Run the smallest relevant suite before widening scope.

The React workspace excludes the intentional failure demo from normal runs; use `npm run test:react:failure-demo` when validating screenshots, videos, traces, and reports.

## Commit & Pull Request Guidelines
Git history is not included in this snapshot, so no repo-specific commit pattern can be verified. Use short imperative subjects such as `add dashboard route mock test`. In PRs, state which workspace changed, list the commands you ran, and attach screenshots or report paths when UI behavior or failure artifacts change.

## Security & Configuration Tips
Do not commit `node_modules`, `dist`, `coverage`, Playwright reports, or auth state files. Keep demo servers bound to the configured localhost ports already defined in each workspace.
