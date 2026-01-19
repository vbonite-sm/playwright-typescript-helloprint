# HelloPrint E2E Test Suite

## Setup
```bash
npm install
npx playwright install
npm test
```

## Architecture

### Project Structure
```
tests/
├── data/
│   ├── i18n/           # Localized strings (one file per language)
│   │   ├── types.ts
│   │   ├── en.ts
│   │   ├── fr.ts
│   │   └── index.ts
│   ├── locales.data.ts # Locale configs (URLs, paths, expected texts)
│   ├── product.data.ts # Product configurations
│   └── pricing.data.ts # Pricing data with quantity ranges
├── pages/
│   ├── BasePage.ts     # Common page actions
│   ├── HelloPrintPage.ts
│   └── SearchPage.ts
├── fixtures/
│   └── test-fixtures.ts
└── specs/
    ├── checkout.spec.ts # E2E checkout flow (Part 1)
    ├── search.spec.ts   # Product search (Part 2)
    ├── pricing.spec.ts  # Dynamic pricing (Part 2)
    └── cart.spec.ts     # Cart functionality (Part 2)
```

### Key Design Decisions

- **Data-driven tests**: Same test logic runs for all locales via `for...of` loop
- **Separated i18n**: Each language in its own file for easy maintenance
- **Page Object Model**: UI interactions encapsulated in page classes
- **Price validation**: Tests verify prices fall within expected ranges

## Test Coverage

### Part 1 - Checkout Flow (`checkout.spec.ts`)
Tests the complete e-commerce checkout journey:
1. Navigate to product page
2. Configure product options (size, material, quantity, etc.)
3. Add to cart
4. Verify cart contents (product name, quantity, price)
5. Proceed to checkout
6. Verify checkout page loads with order summary

### Part 2 - Additional Tests

#### Search Tests (`search.spec.ts`)
**Why chosen?** Search is critical for product discovery. Poor search = lost sales.
- Autocomplete suggestions display
- Navigation from search results
- Empty results handling

#### Pricing Tests (`pricing.spec.ts`)
**Why chosen?** Accurate pricing prevents cart abandonment and builds trust.
- Price updates with quantity changes
- Addon pricing (lamination, rounded corners)
- Price consistency between product page and cart
- Currency display verification

#### Cart Tests (`cart.spec.ts`)
**Why chosen?** Cart is the last step before checkout - errors here mean lost conversions.
- Cart displays added items
- Product details visible
- Cart persistence after refresh
- Multiple items handling

## CI/CD Priority

| Priority | Test Scope | Browsers | Duration | When to Run |
|----------|------------|----------|----------|-------------|
| P0 (Smoke) | Checkout (1 locale) | Chromium | ~2 min | Every commit |
| P1 (Core) | All tests, all locales | Chromium | ~5 min | PR merge |
| P2 (Full) | All tests, all locales | All browsers | ~15 min | Nightly |

### Run Commands
```bash
# Smoke test (P0)
npm run test:checkout:en

# Core tests (P1)
npm run test:chromium

# Full regression (P2)
npm test

# Specific test suites
npm run test:search
npm run test:pricing
npm run test:cart
```

## Adding a New Locale

1. Create translation file: `tests/data/i18n/{code}.ts`
2. Add to `tests/data/i18n/index.ts`
3. Add locale config to `tests/data/locales.data.ts`
4. Add test data entries in spec files

Tests will automatically run for the new locale.

## Reports
```bash
npm run report  # Opens HTML report
```
