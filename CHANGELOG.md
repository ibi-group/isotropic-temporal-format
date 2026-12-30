# isotropic-temporal-format Changelog

## 0.1.2 - 2026-12-29

### Changed

- Fixed the license link in the README. It pointed to a file that doesn't exist.
- Recommends `node ^26.15.1` / `npm ^11.21.3`.

### Internal

- The `lint` script includes `package.json`.

No runtime behavior changed in this release.

## 0.1.1 - 2026-08-23

### Changed

- Recommends `node ^26.7.0` / `npm ^11.19.0`.
- `repository` now uses npm's preferred object form with explicit `type` and `url` properties rather than the `github:` shorthand. This is package metadata only.

No runtime behavior changed in this release.

## 0.1.0 - 2026-07-15

Initial release. Format and parse `Temporal` values using PostgreSQL-style template patterns.

### What it does

`toString` renders a Temporal value to a string and `fromString` parses a string back into a Temporal value, using the same template patterns as PostgreSQL's `to_char` and `to_timestamp`: `YYYY`, `HH24`, `MI`, `FF6`, `Month`, `Day`, and so on.

### Features

- **Every Temporal type**: `Instant`, `ZonedDateTime`, `PlainDateTime`, `PlainDate`, `PlainTime`, `PlainYearMonth`, `PlainMonthDay`, and `Duration`.
- **Round-trips.** Formatting and parsing are two directions of the same pattern definition, so a pattern that renders a value can also read it back.
- **Type-checked patterns.** A pattern that cannot apply to the given value such as a time pattern against a `PlainDate` or a UTC offset against a `PlainTime` raises an `isotropic-error` named `FormatError` rather than silently emitting the pattern name as literal text.
- **Extensible.** Patterns are ordinary objects, so additional pattern sets can be supplied by subclassing.
- **No date library.** Built directly on the native `Temporal` API.
- Ships as native ES modules. There is no CommonJS entry point.
- Recommends `node ^26.5.0` / `npm ^11.17.0`. Uses the global `Temporal` object, so it may not work with older engines without a polyfill.

### Dependencies

`isotropic-error`, `isotropic-for-in`, `isotropic-lexer`, `isotropic-make`, `isotropic-mixin`, `isotropic-property-chainer`.
