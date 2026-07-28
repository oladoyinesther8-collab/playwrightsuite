# Adactin Hotel App – Playwright Test Suite

[![Playwright Tests](https://github.com/oladoyinesther8-collab/playwrightsuite/actions/workflows/playwright.yml/badge.svg)](https://github.com/oladoyinesther8-collab/playwrightsuite/actions/workflows/playwright.yml)

Automated end-to-end test suite for [adactinhotelapp.com](https://adactinhotelapp.com/), a hotel booking demo application, built with **Playwright** and **JavaScript** using the **Page Object Model (POM)** pattern.

## Tech Stack

- **Playwright** – browser automation and test runner
- **JavaScript (Node.js)** – language
- **@faker-js/faker** – dynamic, realistic test data generation
- **dotenv** – environment-based credential management
- **GitHub Actions** – CI/CD pipeline

## Project Structure
## Features Covered

- **Login** – valid/invalid credentials, empty field validation, password masking
- **Sign up** – required fields, format validation, password confirmation matching
- **Hotel search** – dropdown selection, dependent dropdowns, date validation
- **Hotel selection & booking** – form validation, payment details, booking confirmation
- **End-to-end flow** – full journey from login through booking confirmation

## Getting Started

### 1. Clone the repo
\`\`\`bash
git clone https://github.com/oladoyinesther8-collab/playwrightsuite.git
cd YOUR_REPO
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
npx playwright install --with-deps
\`\`\`

### 3. Configure environment variables
Copy the example file and fill in real values:
\`\`\`bash
cp .env.example .env
\`\`\`

\`\`\`
LOGIN_USERNAME=
LOGIN_PASSWORD=
WRONG_USERNAME=
WRONG_PASSWORD=
\`\`\`

### 4. Run the tests
\`\`\`bash
npx playwright test                     # run all tests, headless
npx playwright test --headed            # run with a visible browser
npx playwright test --ui                # interactive UI mode
npx playwright test login.spec.js       # run a specific file
npx playwright test -g "valid login"    # run tests matching a name
\`\`\`

### 5. View the HTML report
\`\`\`bash
npx playwright show-report
\`\`\`

## CI/CD

Tests run automatically on every push and pull request to `main` via **GitHub Actions** (see `.github/workflows/playwright.yml`). Credentials are stored securely as GitHub Secrets rather than committed to the repo.

## Notes

This suite targets a public QA practice site and is intended for learning and demonstrating test automation skills — Page Object Model design, data-driven testing, environment-based configuration, and CI integration.