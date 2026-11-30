# Petstore API Automation Framework

A reusable API automation framework built with **Playwright Test + TypeScript**. The structure follows the Day 4 capstone and carries forward the earlier workbook concepts: REST resources, HTTP methods/status codes, JSON payloads, headers, authentication, negative testing, data correlation, and clean-up.

## Requirements
- Node.js 20+
- npm

## Setup
```bash
npm install
npx playwright install
```

## Run
```bash
npm run type-check
npm run test:smoke
npm run test:pet
npm run test:store
npm test
npm run test:debug
npm run report
```

HTML report is generated in `reports/`. The CI workflow uploads it as an artifact.

## Framework layers
- `config/`: environment and endpoint configuration
- `http/`: reusable API client (headers, request execution, response parsing, timing)
- `models/`: typed request/response data structures
- `builders/`: repeatable test payload creation
- `services/`: Pet, Store and User resource actions
- `auth/`: demo session token caching
- `support/`: request logger
- `tests/`: readable requirement-based automated tests

## Test coverage
- 5 Pet tests
- 4 Store tests
- 2 negative tests
- 1 end-to-end pet-to-order journey
- Additional authentication/token-cache test

## API and authentication notes
Default API is Swagger Petstore v2 (`https://petstore.swagger.io/v2`). Set `API_BASE_URL` to override it. `API_KEY` is read from the environment; the public demo commonly accepts `special-key`.

Petstore's login endpoint returns a demo session string in the `message` field. It is **not** a JWT or a production OAuth token. For a real OAuth 2.0 service, request an access token from the token endpoint, cache it until shortly before `expires_in`, refresh it when possible, and send it as `Authorization: Bearer <access_token>`.

The public Petstore is a shared demo service. Tests use unique IDs and clean up created pets/orders, but shared service instability or resets can still affect results. Verify observed statuses when running; do not claim a test passed until it has actually run.

## CI
GitHub Actions runs type-checking, smoke tests, then the full suite on pushes, pull requests and nightly schedule. Add `API_KEY` under repository **Settings → Secrets and variables → Actions**. Never commit real credentials.

## Naming conventions used
- Classes: singular `PascalCase` (`PetService`)
- Methods: `camelCase` user actions (`placeOrder`)
- Constants: `UPPER_SNAKE_CASE`
- Files: `kebab-case`, one responsibility per file
- Tests: readable requirement statements
