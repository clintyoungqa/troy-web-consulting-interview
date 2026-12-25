# Library Application – QA Assessment

## Overview

This project demonstrates a risk-based approach to manual testing,
requirements traceability, defect reporting, regression testing,
and test automation for the Library Application.

## Automation Framework

- Playwright
- TypeScript – UI test automation
- JavaScript – API test automation
- Page Object Model (POM)
- REST API testing and response validation
- Chromium, Firefox, and WebKit
- Dedicated browser-independent API project
- GitHub Actions continuous integration
- HTML test reporting

## Project Structure

```text
pages/
  DashboardPage.ts
  LoginPage.ts
tests/
  books.spec.ts
  login.spec.ts
  registration.spec.js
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

Run all browser and API projects:

```bash
npx playwright test
```

```bash
npx playwright test --project=chromium --project=firefox --project=webkit
```

Run Chromium only:

```bash
npx playwright test --project=chromium
```

Run API tests independently:

```bash
npx playwright test --project=api
```

Run Chromium tests with a visible browser:

```bash
npx playwright test --project=chromium --headed
```

View the HTML test report:

```bash
npx playwright show-report
```

On Windows, use `npx.cmd` instead of `npx` if PowerShell
execution policies prevent the commands from running.

## Automated Regression Coverage

| Test ID | Scenario | Test Type |
|---|---|---|
| TC-001 | Successful login with valid credentials | UI – TypeScript |
| TC-002 | Invalid login with incorrect password | UI – TypeScript |
| TC-003 | Successful logout | UI – TypeScript |
| TC-015 | Search for an existing book title | UI – TypeScript |
| TC-018 | Navigate Next and Previous pages | UI – TypeScript |
| TC-023 | General User cannot edit a book | UI – TypeScript |
| TC-036 | Reject registration with an invalid password | API – JavaScript |

Six UI test cases execute across three browser projects.
The JavaScript API test executes independently to avoid
redundant browser-independent requests.

## API Testing

The registration API test validates server-side password
requirements using a direct HTTP POST request.

Assertions include:

- HTTP 400 Bad Request
- Missing digit validation error
- Missing uppercase character validation error

Unique synthetic email addresses are generated for each
execution. No successful account creation is expected.

## Execution Results

Executed locally on December 24, 2026.

| Project | Passed | Failed |
|---|---:|---:|
| Chromium | 6 | 0 |
| Firefox | 6 | 0 |
| WebKit | 6 | 0 |
| JavaScript API | 1 | 0 |
| Total | 19 | 0 |

- Unique automated test cases: 7
- Total automated executions: 19
- Pass rate: 100%
- Total execution time: 28.5 seconds

## Manual Testing Summary

- 34 manual test cases designed
- 34 manual test cases executed
- 31 passed
- 3 failed
- 0 not executed
- 100% execution coverage
- 91.2% pass rate

Detailed requirements, manual test cases, execution results,
defects, observations, supporting evidence, and release
recommendations are provided in the accompanying QA workbook.

## Continuous Integration

A manually triggered GitHub Actions workflow executes the
regression suite across Chromium, Firefox, WebKit, and a
dedicated API project on an Ubuntu runner.

Credentials are managed through GitHub Actions Secrets
and are not committed to the repository.

Validated on December 24, 2026:

- Tests passed: 19/19
- Test execution time: 43 seconds
- CI job duration: 1 minute, 43 seconds
- Workflow status: Successful

An earlier CI attempt timed out during environment setup.
A subsequent run completed successfully without changes
to the test code or configuration.

## Automation Strategy

Automation prioritizes stable, repeatable regression scenarios
that provide meaningful coverage without unnecessarily changing
shared application data.

UI automation uses TypeScript and the Page Object Model
to improve maintainability and separation of responsibilities.

JavaScript API automation demonstrates direct endpoint testing,
HTTP response validation, and server-side input validation.

Successful registration and other state-changing workflows
remain manual due to application stability and shared test
data dependencies.

## AI Usage

ChatGPT assisted with test case organization, defect documentation,
automation development, troubleshooting, and documentation.

All recorded test execution results were verified through
manual observation or actual automated test execution.