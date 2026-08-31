# Momenta Playwright Assignment

Playwright and TypeScript automation for Sauce Demo UI tests and ReqRes API tests.

Repository: <https://github.com/EslamShamy1992/Momenta-Task>

## Prerequisites

Install [Node.js](https://nodejs.org/) version 20 or later.

Confirm the installation:

```powershell
node --version
npm --version
```

## Create a New Playwright Project

From an empty folder, initialize a new Playwright project with:

```powershell
npm init playwright@latest
```

Choose **TypeScript** when prompted, then allow Playwright to download its browsers.

## Install This Repository

Clone the repository and install its dependencies and Playwright browsers:

```powershell
git clone https://github.com/EslamShamy1992/Momenta-Task.git
Set-Location Momenta-Task
npm install
npx playwright install
```

## Environment

Create the local environment file:

```powershell
Copy-Item .env.example .env
```

The default `.env` values use the public Sauce Demo and ReqRes services. The file is ignored by Git, so update it locally when credentials or endpoints change.

## Run Tests

Run the full suite, including API tests and UI tests in Chromium, Firefox, and WebKit:

```powershell
npm test
```

Run a specific suite:

```powershell
npm run test:ui
npm run test:api
```

Check TypeScript without running tests:

```powershell
npm run typecheck
```

## Test Report

Open the HTML report after a run:

```powershell
npm run test:report
```

Failure screenshots, videos, and traces are stored in `test-results/`.

## Playwright MCP

This project includes the Playwright MCP server through `@playwright/mcp`. Its workspace configuration is in `.vscode/mcp.json`.

Playwright MCP lets compatible AI tools inspect live pages, navigate the application, interact with controls, capture browser evidence, and help generate or debug Playwright tests. It uses the locally installed project package, so the tooling version stays aligned with this repository.

## Project Structure

```text
src/
	config/               Shared test constants
	data/                 Faker data helpers
	pages/                Page Object Model classes
tests/
	api/                  ReqRes API tests
	setup/                Authentication storage-state setup
	ui/                   Sauce Demo UI tests
.github/workflows/      GitHub Actions workflow
playwright.config.ts    Playwright projects and settings
```

## Page Object Model

The UI tests use the Page Object Model (POM) pattern. Each file in `src/pages/` represents one Sauce Demo page and owns that page's locators and actions. Test files in `tests/ui/` use those page objects to describe the user scenario and assertions.

This keeps selectors out of test files, reduces duplicated page interactions, and makes UI changes easier to maintain.

## Continuous Integration

After you push code to GitHub, the workflow in `.github/workflows/playwright.yml` runs automatically. It installs dependencies and browsers, checks TypeScript, runs `npm test`, and uploads the HTML report as a GitHub Actions artifact. The same workflow also runs for pull requests.