# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## v0.3.16 - 2026-12-25

#### 🐛 Fixed

* Update `clasp open` command to `clasp open-script` for Google Apps Script (#237)
* Add Babel transpilation for Google Apps Script compatibility in the build (#236)

## v0.3.15 - 2026-12-24

#### 🔒 Security

* Bump `semver` from 6.3.1 to 6.3.2 to address security vulnerability GHSA-rfgr-cjwv-66j6 (#235)

#### 📦 Dependencies

* Bump `hono` from 4.13.18 to 4.13.28 (#233) and `domutils` from 4.0.2 to 4.1.2 (#234)

## v0.3.14 - 2026-12-11

#### 📦 Dependencies

* Bump `minimatch` (#230), `cross-spawn` (#232), `glob` (#231), and `rollup` (#225); bump dev-dependencies group (#229, #227) and `eslint` group (#224)

#### 🚀 CI

* Reduce Dependabot frequency and groups

## v0.3.13 - 2026-11-18

#### 📦 Dependencies

* Bump `sanitize-html` (#221), `hono` to 4.13.18 (#220), `rollup` (#222), `@babel/core` (#223), types group (#218), dev-dependencies group (#219), and `eslint` group (#216)

## v0.3.12 - 2026-11-03

#### 🔧 Changed

* Migrate project to ES modules; migrate package manager from npm to pnpm (remove `package-lock.json`, update docs and CI)

#### 📦 Dependencies

* Bump `sanitize-html` to 2.18.1 (#207), `body-parser` and `ip-address`, dependencies and overrides (#215), `rollup` (#199, #203, #206, #210), `eslint` group (#198, #202, #205), `fast-uri` (#208), `@types/google-apps-script` (#211), `@babel/core` (#212), `@hono/node-server` to 2.1.6 (#213), `qs` to 6.17.0 (#209), dev-dependencies group (#200), and `@modelcontextprotocol/sdk` (#201)

## v0.3.11 - 2026-10-07

#### 📦 Dependencies

* Bump `hono` (#191, #193), `ip-address` (#192), `fast-uri` (#190), `prettier` (#189), `rollup` (#185, #188, #194), `source-map-js` (#197), `proxy-addr` (#196), `brace-expansion` (#195), `@types/google-apps-script` (#182), dev-dependencies group (#183, #186), jest group (#184), and `eslint` group (#181)

## v0.3.10 - September 10, 2026

#### 📦 Dependencies

* Bump `js-yaml` to 4.3.2 (#180), `nanoid` (#179), `hono` to 4.13.1 (#161), `@google/clasp` (#171, #178), `@hono/node-server` (#165), `@types/google-apps-script` (#164), `browserslist` (#174), `@humanfs/node` (#173), `rollup` (#163, #169, #177), `eslint` group (#166, #168, #170, #175), `globals` (#162), and `jest` group (#176)

## v0.3.9 - 2026-08-06

#### 📦 Dependencies

* Bump `fast-uri` (#152, #160), `ip-address` (#159), `postcss` to 8.5.25 (#158), `brace-expansion` (#157), `rollup` (#156), `eslint` group (#150, #155), dev-dependencies group (#151), `eslint-plugin-jest` (#154), and `hono` to 4.12.31 (#153)

## v0.3.8 - 2026-07-22

#### 🔒 Security

* Override `js-yaml` to `4.2.0` to address CVE-2026-53550 (#141)

#### 🚀 CI

* Update Node.js CI matrix and engine requirements (#146); bump `actions/checkout` (#138) and `actions/setup-node` (#148)

#### 📦 Dependencies

* Bump `rollup` (#140, #143), `eslint` group (#139, #145), `prettier` (#144, #147), `hono` to 4.12.26 (#137), and `eslint-plugin-jest` (#142)

## [0.3.7] - 2026-06-16

### Security

- Bump and override `uuid` to `^11.1.1` for CVE-2026-41907 to address security vulnerability CVE-2026-41907 (#128).

### Changed

- Bump `sanitize-html` from 2.17.4 to 2.17.5 (#134) and `qs` from 6.14.2 to 6.15.2 (#125) in production dependencies.
- Bump `prettier` from 3.8.3 to 3.8.4 (#136), `hono` from 4.12.18 to 4.12.23 (#132), and the development-dependencies group with 2 updates: `@babel/core` from 7.29.0 to 7.29.7 and `@babel/preset-env` from 7.29.5 to 7.29.7 (#131).
- Bump the rollup group with 2 updates: `rollup` from 4.60.4 to 4.61.0 (#133) and `@rollup/plugin-commonjs` from 29.0.2 to 29.0.3 (#130).
- Bump the eslint group with 3 updates: `eslint` from 10.4.0 to 10.4.1 (#129) and from 10.3.0 to 10.4.0 (#126), and `eslint-plugin-prettier` from 5.5.5 to 5.5.6 (#129).
- Bump `@types/google-apps-script` from 2.0.9 to 2.0.11 (#135) and from 2.0.8 to 2.0.9 (#127) in the types group.

## [0.3.6] - 2026-05-19

### CI

- Extend cooldown period for all dependencies (#119).

### Changed

- Bump rollup from 4.60.3 to 4.60.4 in the rollup group (#124).
- Bump sanitize-html from 2.17.3 to 2.17.4 in the production-dependencies group (#122).
- Bump the jest group with 2 updates: babel-jest from 30.3.0 to 30.4.1 and jest from 30.3.0 to 30.4.2 (#123).
- Bump @babel/preset-env from 7.29.3 to 7.29.5 in the development-dependencies group (#121).
- Bump rollup from 4.60.2 to 4.60.3 in the rollup group (#120).
- Bump the eslint group with 2 updates: eslint from 10.2.1 to 10.3.0 and globals from 17.5.0 to 17.6.0 (#119).

## [0.3.5] - 2026-05-09

### Changed

- Bump @babel/plugin-transform-modules-systemjs from 7.29.0 to 7.29.4 (#118).
- Bump fast-uri from 3.1.0 to 3.1.2 (#117).
- Bump hono from 4.12.7 to 4.12.18 (#116, #107, #104).
- Bump ip-address and express-rate-limit (#115).
- Bump @babel/preset-env from 7.29.2 to 7.29.3 (#114).
- Bump postcss from 8.5.6 to 8.5.12 (#113).
- Bump the rollup group with 1 update: rollup from 4.60.1 to 4.60.2 (#112).
- Bump the eslint group with multiple updates (#111, #109, #105).
- Bump prettier from 3.8.1 to 3.8.3 (#110, #106).
- Bump sanitize-html from 2.17.2 to 2.17.3 (#108).

## [0.3.4] - 2026-03-31

### CI

- Drop Node.js 18 support and update engine requirements (#101).

### Changed

- Bump the rollup group with 1 update: rollup from 4.59.0 to 4.60.0 (#100).
- Bump the eslint group with 2 updates: eslint from 10.0.3 to 10.1.0 and eslint-plugin-jest from 29.15.0 to 29.15.1 (#99).
- Bump picomatch from 4.0.3 to 4.0.4 and 2.3.1 to 2.3.2 (#98).
- Bump the development-dependencies group with 2 updates (#97).
- Bump the jest group with 2 updates (#96).
- Bump sanitize-html from 2.17.1 to 2.17.2 in the production-dependencies group (#95).
- Bump flatted from 3.3.3 to 3.4.2 (#94).
- Bump eslint from 10.0.0 to 10.0.3 in the eslint group (#93).
- Bump hono from 4.12.5 to 4.12.7 (#92).

## [0.3.3] - 2026-03-10

### CI

- Simplify node_modules caching in CI workflow.

### Changed

- Bump the eslint group with multiple updates (#88, #81, #76, #71, #67).
- Bump the rollup group with multiple updates (#89, #84, #77, #72, #69).
- Bump the development-dependencies group with multiple updates (#82, #78, #73, #70, #68).
- Bump `sanitize-html` in the production-dependencies group (#80).
- Bump `@types/sanitize-html` in the types group (#90).
- Bump `hono` from 4.11.7 to 4.12.5 (#79, #83, #87).
- Bump `@hono/node-server` from 1.19.9 to 1.19.10 (#86).
- Bump `minimatch` (#85).
- Bump `qs` from 6.14.1 to 6.14.2 (#75).
- Bump `@modelcontextprotocol/sdk` from 1.24.0 to 1.26.0 (#74).

## [0.3.2] - 2026-01-06

### CI

- Improved workflow efficiency with caching and concurrency.
- Refined Dependabot configuration for dependency updates.

### Changed

- Bump `rollup` from `4.53.3` to `4.55.1` in the rollup group (#61, #63).
- Bump `eslint`, `eslint-plugin-jest`, `@eslint/js` and `globals` in the eslint group (#60, #62, #66).
- Bump `prettier` in the development-dependencies group (#55, #59).
- Bump `qs` from `6.14.0` to `6.14.1` (#65).
- Bump `jws` from `4.0.0` to `4.0.1` (#58).
- Bump `@modelcontextprotocol/sdk` from `1.21.0` to `1.24.0` (#57).
- Bump `express` from `5.1.0` to `5.2.1` (#56).

### Documentation

- Enhanced README with project badges and section emojis.

## [0.3.1] - 2025-11-18

### Changed

- Override `glob` dependency version to `^11.1.0` to mitigate potential security vulnerabilities or compatibility issues.
- Bump `rimraf` from `6.0.1` to `6.1.0`.
- Bump `@rollup/plugin-commonjs` from `28.0.7` to `28.0.8` and `rollup` from `4.52.4` to `4.52.5`.
- Bump `js-yaml` from `3.14.1` to `3.14.2`.
- Bump `@babel/core` from `7.28.4` to `7.28.5` and `@babel/preset-env` from `7.28.3` to `7.28.5`.
- Bump `@eslint/js` from `9.37.0` to `9.39.1`, `eslint` from `9.37.0` to `9.39.1`, `eslint-plugin-jest` from `29.0.1` to `29.1.0` and `globals` from `16.4.0` to `16.5.0`.
- Bump `@google/clasp` from `2.5.0` to `3.1.0`.
- Bump `@types/google-apps-script` from `2.0.5` to `2.0.7`.
- Bump `actions/setup-node` from `5` to `6`.

## [0.3.0] - 2025-10-15

### Added

- Introduced `dateFormatterFactory` to reduce code duplication.
- Added unit tests for `dateFormatterFactory`.

### Changed

- Updated numerous development dependencies to their latest versions.

### Documentation

- Improved README with Quick Start and professional restructure.
- Updated usage and development guides for `dateFormatterFactory`.
- Updated project name in README and added a "Contributing" section.

## [0.2.3] - 2025-10-15

### Fixed

- Potential fix for code scanning alert by adding `permissions` to the CI workflow.
- Removed `appssscript.json` from `.gitignore` to allow `clasp` deployments.

### Changed

- Improved build process and configuration.
- Grouped dependabot updates for npm and GitHub Actions.
- Updated numerous development dependencies to their latest versions.
- Implemented a new GitHub Actions workflow for continuous integration to improve code quality.

### Removed

- Removed the unused `subtractYears` function from the codebase.

### Documentation

- Added comprehensive `usage.md` and `development.md` guides.
- Expanded `GEMINI.md` with more details on gitmoji conventions.

## [0.2.2] - 2025-08-20

### Fixed

- Resolved test failures by exporting functions to be available in the Node.js test environment.

### Changed

- Updated the Rollup configuration to adjust the build process for a single entry point and IIFE output.
- Configured tree shaking in Rollup to potentially reduce bundle size.
- Improved the build script to more reliably remove Node.js-specific code from the final bundle.
- Enhanced the date matching pattern in the Corel affiliate email example to be more flexible.

## [0.2.1] - 2025-08-20

### Removed

- Removed `gas-mock-globals` to resolve a security vulnerability in `lodash.set`.

### Changed

- Moved test file from `src/` to `test/` directory for better project structure.

## [0.2.0] - 2025-08-20

### Added

- Add `mode` option to process emails as plain text or HTML.
- Implement testing and refactor core logic.
- Add build process for examples with exclusion.
- Add and configure ESLint and Prettier.
- Create `dependabot.yml` for CI.
- Create `FUNDING.yml`.

### Fixed

- Handle undefined mode in `findMessages`.
- Update queries for `removeAffiliatesOne` and `removeMoneyHeroInfo` examples.
- Resolve all linting errors.

### Security

- Sanitize `<script>` tags from HTML using regex in `findMessages`.

### Changed

- Simplify query for `removeNamecheapAffiliateInfo` example.
- Bump `@types/google-apps-script` from 1.0.78 to 1.0.99.
- Bump `@google/clasp` from 2.4.2 to 2.5.0.
- Bump `braces` from 3.0.2 to 3.0.3.

### Documentation

- Update `README.md` with `mode` option.
- Update development guidelines.
- Update documentation and project files.

## [0.1.0] - 2024-03-12

### Added

- Add example for GitHub Dependabot alerts.
- Initial commit.

### Changed

- Comment regex patterns in `examples.js`.

### Documentation

- Create code of conduct.
- Add author's website URL to `package.json`.
