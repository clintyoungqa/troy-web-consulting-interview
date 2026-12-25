# Library Application – QA Assessment

## Overview

This project demonstrates a risk-based approach to manual testing,
requirements traceability, defect reporting, regression testing,
and test automation for the Library Application.

## Automation Framework

- Playwright
- TypeScript
- Page Object Model (POM)
- Chromium, Firefox, and WebKit
- GitHub Actions workflow

## Project Structure

```text
pages/
  DashboardPage.ts
  LoginPage.ts
tests/
  books.spec.ts
  login.spec.ts
.github/
  workflows/
    playwright.yml
playwright.config.ts
package.json
package-lock.json
```

## Setup

Prerequisites: Node.js and npm.

Install project dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Credential Management

Credentials are supplied through environment variables and are
not stored in the repository.

For PowerShell, execute the following commands:

```powershell
$env:TEST_USERNAME = Read-Host "Librarian email"
$env:TEST_PASSWORD = [System.Net.NetworkCredential]::new("", (Read-Host "Librarian password" -AsSecureString)).Password

$env:GENERAL_USER_EMAIL = Read-Host "General User email"
$env:GENERAL_USER_PASSWORD = [System.Net.NetworkCredential]::new("", (Read-Host "General User password" -AsSecureString)).Password
```

Use valid test accounts for each application role.

## Running Automated Tests

Run all configured browsers:

```bash
npx playwright test
```

Run Chromium only:

```bash
npx playwright test --project=chromium
```

Run tests with visible browsers:

```bash
npx playwright test --headed
```

View the HTML test report:

```bash
npx playwright show-report
```

On Windows, use `npx.cmd` instead of `npx` if PowerShell
execution policies prevent the commands from running.

## Automated Regression Coverage

| Test ID | Scenario |
|---|---|
| TC-001 | Successful login with valid credentials |
| TC-002 | Invalid login with incorrect password |
| TC-003 | Successful logout |
| TC-015 | Search for an existing book title |
| TC-018 | Navigate Next and Previous pages |
| TC-023 | General User cannot edit a book |

## Execution Results

Executed locally on December 24, 2026.

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 6 | 0 |
| Firefox | 6 | 0 |
| WebKit | 6 | 0 |
| Total | 18 | 0 |

Total execution time: 53.5 seconds.

## Manual Testing Summary

- 33 manual test cases designed
- 31 manual test cases executed
- 27 passed
- 4 failed
- 2 not executed
- 3 confirmed defects
- 1 observation pending requirements clarification

Detailed requirements, manual test cases, results, findings,
screenshots, and release recommendations are provided in the
accompanying QA workbook.

## Continuous Integration

## Continuous Integration

A manually triggered GitHub Actions workflow executes the
regression suite across Chromium, Firefox, and WebKit on
an Ubuntu runner.

Credentials are managed through GitHub Actions Secrets
and are not committed to the repository.

Validated on December 24, 2026:

- Tests passed: 18/18
- Test execution time: 41.5 seconds
- CI job duration: 1 minute, 30 seconds
- Workflow status: Successful

## Automation Strategy

Automation prioritizes stable, repeatable regression scenarios
that provide meaningful coverage without unnecessarily changing
shared application data.

Registration and state-changing workflows remain manual for
this assessment due to application stability and test data
dependencies.

## AI Usage

ChatGPT assisted with test case organization, defect documentation,
automation development, troubleshooting, and documentation.

All recorded test execution results were verified through
manual observation or actual automated test execution.