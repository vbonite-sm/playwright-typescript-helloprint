# HelloPrint Playwright Test Suite

End-to-end test automation for [HelloPrint](https://www.helloprint.co.uk/) using Playwright with TypeScript.

## Features

- **Page Object Model (POM)** - Clean separation of test logic and page interactions
- **Multi-locale Support** - Tests run against English (IE) and French (FR) locales
- **Data-driven Tests** - Centralized test data with i18n support
- **AAA Pattern** - Tests follow Arrange-Act-Assert structure

## Project Structure

```
tests/
├── data/
│   ├── i18n/              # Internationalization
│   │   ├── en.ts          # English translations
│   │   ├── fr.ts          # French translations
│   │   ├── types.ts       # Type definitions
│   │   └── index.ts       # Barrel exports
│   ├── locales.data.ts    # Locale configurations
│   ├── pricing.data.ts    # Price ranges and addon costs
│   └── product.data.ts    # Product configurations
├── fixtures/
│   └── test-fixtures.ts   # Playwright fixtures
├── pages/
│   ├── BasePage.ts        # Base page object
│   ├── HelloPrintPage.ts  # Product & cart interactions
│   └── SearchPage.ts      # Search functionality
└── specs/
    ├── checkout.spec.ts   # Checkout flow tests
    ├── search.spec.ts     # Search functionality tests
    ├── pricing.spec.ts    # Dynamic pricing tests
    └── cart.spec.ts       # Cart functionality tests
```

## Prerequisites

- Node.js 18+
- npm or yarn

## Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Running Tests

```bash
# Run all tests
npm test

# Run with UI mode
npm run test:ui

# Run specific spec
npx playwright test checkout.spec.ts

# Run in headed mode
npx playwright test --headed

# Run specific browser
npx playwright test --project=chromium
```

## Test Reports

```bash
# Generate and view HTML report
npx playwright show-report
```

## Configuration

Tests are configured in `playwright.config.ts`:

- **Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Base URL**: https://www.helloprint.co.uk
- **Retries**: 2 on CI, 0 locally
- **Workers**: 1 (sequential execution)

## Adding a New Locale

1. Create a new file in `tests/data/i18n/` (e.g., `de.ts`)
2. Export the translations following the `LocalizedStrings` interface
3. Add the locale to `tests/data/i18n/index.ts`
4. Add locale config to `tests/data/locales.data.ts`

## CI/CD

The test suite is designed for CI integration:

```yaml
# Example GitHub Actions
- name: Install dependencies
  run: npm ci

- name: Install Playwright
  run: npx playwright install --with-deps

- name: Run tests
  run: npm test
```
