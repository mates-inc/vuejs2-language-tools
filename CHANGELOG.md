# Changelog

## 1.0.0-alpha (2026-03-25)

### Policy

- This fork stays on major version `1`. We do not follow upstream major version numbers anymore.
- Releases stay on the `1.0.0-alpha` line while this remains a light-maintenance fork for @mates-inc.
- This repository exists only to keep salted-away internal Vue 2 projects barely operable. It is not a recommendation to continue Vue 2 usage.

### Changed

- Restored Vue 2 support in the language tooling stack, including `vueCompilerOptions.target: 2` and `2.7`.
- Reintroduced Vue 2-specific template handling such as legacy `v-model`, `default.extend()`, and `$scopedSlots`.
- Reworked the VS Code extension for internal clone + VSIX installation instead of Marketplace publishing.
- Migrated repo tooling to a Vite+ centered workflow with `vp install`, `vp run fmt`, `vp run lint`, `vp run test`, and `vp run build:vsix`.
- Removed `tsslint` and `lerna` from the maintenance workflow to keep this fork smaller and easier to operate internally.
- Simplified CI to build and upload the internal VSIX artifact instead of publishing to public marketplaces.
