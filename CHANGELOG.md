# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-05

### Added

- Three HomeLink button devices (click state), the `button_pressed` scene trigger, the `check_connection` scene action and the `homelink_status` dashboard widget.
- Manifest and documentation in English, French, German and Spanish; new cover image.

### Changed

- The integration is cloud-only. The Gentex cloud client is not wired yet: the integration reports "not connected" until it is.

### Removed

- The template demo devices, weather provider, actions and their tests.

[Unreleased]: https://github.com/gboulvin/gladys-homelink/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-homelink/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-homelink/releases/tag/v1.1.0
