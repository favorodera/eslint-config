# Changelog

## v7.1.0 [2027-01-02]

[compare changes](https://github.com/favorodera/eslint-config/compare/v7.0.0...v7.1.0)

### Bug Fixes

- Support Node.js 24 to 26 again ([22814ef](https://github.com/favorodera/eslint-config/commit/22814ef))

  Renovate had raised the minimum to 26.15.1 with each new Node release, though the
  readme says 24 and every plugin runs on it. The build target follows this range, so
  the package is compiled for Node 24 again. With an upper bound, Renovate moves that
  instead of the minimum.

- Support Node.js 24 to 26 again ([#69](https://github.com/favorodera/eslint-config/pull/69))

### ❤️ Contributors

- Favour  Emeka <favorodera@gmail.com>
- Favour Emeka <favorodera@gmail.com>


## v7.0.0 [2027-01-02]

[compare changes](https://github.com/favorodera/eslint-config/compare/v6.0.0...v7.0.0)

### Bug Fixes

- **config:** Disable restrictive preset rules ([5237a87](https://github.com/favorodera/eslint-config/commit/5237a87))

  Disable overly strict lint rules across preset configurations to reduce
  unnecessary errors and friction. Also add Wrangler build output to default
  ignore patterns.

  - Disable markdown label and link fragment rules
  - Turn off unicorn boolean and nested call rules
  - Remove vitest top-level describe requirement
  - Add .wrangler directory to default ignores


### Documentation

- Fix the folder name in the setup steps ([64287b3](https://github.com/favorodera/eslint-config/commit/64287b3))
- Fix the folder name in the setup steps ([#66](https://github.com/favorodera/eslint-config/pull/66))

### Chores

- **deps:** Update node.js to v26 ([d0f5421](https://github.com/favorodera/eslint-config/commit/d0f5421))
- **deps:** Update node.js to v26 ([#68](https://github.com/favorodera/eslint-config/pull/68))
- **deps:** Update dependency eslint-plugin-unicorn to v81 ([9fa6142](https://github.com/favorodera/eslint-config/commit/9fa6142))
- **deps:** Update dependency eslint-plugin-unicorn to v81 ([#67](https://github.com/favorodera/eslint-config/pull/67))

### ❤️ Contributors

- Favour  Emeka <favorodera@gmail.com>
- Favour Emeka <favorodera@gmail.com>


## v6.0.0 [2026-12-27]

[compare changes](https://github.com/favorodera/eslint-config/compare/v5.0.0...v6.0.0)

### Features

- **config:** ⚠️  Make css, tailwind, vitest, and vue opt-in ([49d69cc](https://github.com/favorodera/eslint-config/commit/49d69cc))

  Projects no longer load plugins for tools they do not use. The default
  config loads 1,722 modules instead of 3,149.

  - Index every group and its options in `src/configs/index.ts`
  - Drop rules and options that repeat the plugins' recommended sets
  - Load the Vue compiler only when Vue blocks are processed
  - Let the pnpm and tailwind groups work without jsonc and css
  - Point the package `types` field at the emitted declaration file

  BREAKING CHANGE: `css`, `tailwind`, `vitest`, and `vue` are off until
  enabled. The `./utils` export, the `BooleanSharedOptions` and
  `PromisedTypedConfigFlatItemArray` types, and the
  `favorodera/code-in-markdown/setup` config item are removed.

- **config:** ⚠️  Make css, tailwind, vitest, and vue opt-in ([#65](https://github.com/favorodera/eslint-config/pull/65))

### Bug Fixes

- **code-in-markdown:** Disable unused refs and invalid properties ([84e2157](https://github.com/favorodera/eslint-config/commit/84e2157))

  Snippets often use refs and CSS custom properties that they do not declare.

- **markdown:** Skip code blocks no enabled group can parse ([778ae34](https://github.com/favorodera/eslint-config/commit/778ae34))

  With css and vue off by default, valid CSS and Vue snippets in Markdown went to the JavaScript or TypeScript parser and failed. Ignore those blocks unless a group that provides their language is on.


### Documentation

- **readme:** Use a native heading instead of generated images ([e8e1235](https://github.com/favorodera/eslint-config/commit/e8e1235))

### Chores

- **deps:** Update non-major dependencies ([2e19fe5](https://github.com/favorodera/eslint-config/commit/2e19fe5))
- **deps:** Update non-major dependencies ([#63](https://github.com/favorodera/eslint-config/pull/63))
- **vscode:** Add unparsable to dictionary ([c67ee98](https://github.com/favorodera/eslint-config/commit/c67ee98))

#### ⚠️ Breaking Changes

- **config:** ⚠️  Make css, tailwind, vitest, and vue opt-in ([49d69cc](https://github.com/favorodera/eslint-config/commit/49d69cc))

  Projects no longer load plugins for tools they do not use. The default
  config loads 1,722 modules instead of 3,149.

  - Index every group and its options in `src/configs/index.ts`
  - Drop rules and options that repeat the plugins' recommended sets
  - Load the Vue compiler only when Vue blocks are processed
  - Let the pnpm and tailwind groups work without jsonc and css
  - Point the package `types` field at the emitted declaration file

  BREAKING CHANGE: `css`, `tailwind`, `vitest`, and `vue` are off until
  enabled. The `./utils` export, the `BooleanSharedOptions` and
  `PromisedTypedConfigFlatItemArray` types, and the
  `favorodera/code-in-markdown/setup` config item are removed.

- **config:** ⚠️  Make css, tailwind, vitest, and vue opt-in ([#65](https://github.com/favorodera/eslint-config/pull/65))

### ❤️ Contributors

- Favour  Emeka <favorodera@gmail.com>
- Favour Emeka <favorodera@gmail.com>


## v5.0.0 [2026-12-11]

[compare changes](https://github.com/favorodera/eslint-config/compare/v4.0.1...v5.0.0)

### Bug Fixes

- **markdown:** Disable vue/no-unused-properties ([189c4b7](https://github.com/favorodera/eslint-config/commit/189c4b7))

  Disable `vue/no-unused-properties` in markdown
  code blocks to prevent false positives when
  documenting properties in component snippets.

  - Disable `vue/no-unused-properties`

- **deps:** Widen eslint peer dependency to ^10.0.0 ([6189679](https://github.com/favorodera/eslint-config/commit/6189679))

  Lower the minimum `eslint` peer dependency from `^10.16.0` to `^10.0.0`
  so projects on earlier ESLint 10 releases can install without peer
  dependency conflicts.


### Documentation

- Update PR template and commit guidelines ([ff25aa0](https://github.com/favorodera/eslint-config/commit/ff25aa0))

  - Allow any appropriate scope in commit titles
  - Add `@coderabbitai` prompts to PR template
  - Remove changelog type list from guide


### Chores

- **config:** Fix style key and remove template ([d02241b](https://github.com/favorodera/eslint-config/commit/d02241b))

  - Rename `styles` to `style` under `types`
  - Remove `emptyChangelogContent` from `templates`

- Update contribution and tooling settings ([#61](https://github.com/favorodera/eslint-config/pull/61))

### ❤️ Contributors

- Favour  Emeka <favorodera@gmail.com>
- Favour Emeka <favorodera@gmail.com>


## v4.0.1 [2026-12-07]

[compare changes](https://github.com/favorodera/eslint-config/compare/v4.0.0...v4.0.1)

### Chores

- **deps:** Update non-major dependencies ([0312192](https://github.com/favorodera/eslint-config/commit/0312192))
- **deps:** Update non-major dependencies ([#59](https://github.com/favorodera/eslint-config/pull/59))


## v4.0.0 [2026-12-03]

[compare changes](https://github.com/favorodera/eslint-config/compare/v3.6.1...v4.0.0)

### Features

- **config:** Replace spacing rules with stylistic/list-style ([#58](https://github.com/favorodera/eslint-config/pull/58))

### Bug Fixes

- **javascript:** Use default arrow-body-style ([7acf653](https://github.com/favorodera/eslint-config/commit/7acf653))

  Remove the `'always'` option from `arrow-body-style` so it uses
  ESLint's default (`as-needed`) behavior instead of requiring braces on
  every arrow function.


### Refactors

- **stylistic:** Adopt stylistic/list-style rule ([8c3d693](https://github.com/favorodera/eslint-config/commit/8c3d693))

  Consolidate multiple formatting rules into stylistic/list-style
  to simplify the config and streamline spacing for lists and
  brackets.

  - Replace individual spacing rules with list-style
  - Clean up arrow function syntax in codebase


### Chores

- **deps:** Update non-major dependencies ([ce71514](https://github.com/favorodera/eslint-config/commit/ce71514))
- **deps:** Update non-major dependencies ([#54](https://github.com/favorodera/eslint-config/pull/54))
- **deps:** Update dependency eslint-plugin-unicorn to v80 ([430ad3a](https://github.com/favorodera/eslint-config/commit/430ad3a))
- **deps:** Update dependency eslint-plugin-unicorn to v80 ([#57](https://github.com/favorodera/eslint-config/pull/57))
- **deps:** Update dependency @stylistic/eslint-plugin to v6 ([3e00860](https://github.com/favorodera/eslint-config/commit/3e00860))
- **deps:** Update dependency @stylistic/eslint-plugin to v6 ([#56](https://github.com/favorodera/eslint-config/pull/56))
- **deps:** Update dependency @eslint/markdown to v9 ([fc9b835](https://github.com/favorodera/eslint-config/commit/fc9b835))
- **deps:** Update dependency @eslint/markdown to v9 ([#55](https://github.com/favorodera/eslint-config/pull/55))

### 🎨 Styles

- **vscode:** Remove trailing comma from extension recommendations ([5bb8e27](https://github.com/favorodera/eslint-config/commit/5bb8e27))

### ❤️ Contributors

- Favour  Emeka <favorodera@gmail.com>
- Favour Emeka <favorodera@gmail.com>


## v3.6.1 [2026-11-23]

[compare changes](https://github.com/favorodera/eslint-config/compare/v3.6.0...v3.6.1)

### Chores

- Update release config and repo templates ([7927490](https://github.com/favorodera/eslint-config/commit/7927490))

  Update workspace release configuration, repo documentation,
  and GitHub templates.

  - Update relizy config and bump to v2.4.0
  - Simplify GitHub PR and issue templates
  - Streamline contributing guidelines

- Update release config and repo templates ([#51](https://github.com/favorodera/eslint-config/pull/51))
- **deps:** Update non-major dependencies ([8168547](https://github.com/favorodera/eslint-config/commit/8168547))
- **deps:** Update non-major dependencies ([#52](https://github.com/favorodera/eslint-config/pull/52))

### ❤️ Contributors

- Favour  Emeka ([@favorodera](https://github.com/favorodera))
- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.5.0...v3.6.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v3.5.0...v3.6.0)

### Fixed

- **vue:** Disable require-explicit-slots rule ([7dc2a73](https://github.com/favorodera/eslint-config/commit/7dc2a73))
- **vue:** Disable require-explicit-slots rule ([#50](https://github.com/favorodera/eslint-config/pull/50))

### ❤️ Contributors

- Favour  Emeka ([@favorodera](https://github.com/favorodera))
- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.4.0...v3.5.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v3.4.0...v3.5.0)

### Fixed

- **rules:** Update stylistic and Vue rule configs ([19396bc](https://github.com/favorodera/eslint-config/commit/19396bc))

  - Add object-curly-spacing rule
  - Remove vue/no-literals-in-template

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.3.0...v3.4.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v3.3.0...v3.4.0)

### Fixed

- **rules:** Relax Node.js runtime version constraint ([1321631](https://github.com/favorodera/eslint-config/commit/1321631))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.2.0...v3.3.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v3.2.0...v3.3.0)

### Added

- **rules:** Expand Vue and stylistic ESLint rules ([7b8a75d](https://github.com/favorodera/eslint-config/commit/7b8a75d))

  - Add additional formatting rules for Vue and style
  - Disable noisy rules in markdown code blocks
  - Configure devEngines requirements in package.json

- **rules:** Expand Vue and stylistic ESLint rules ([#47](https://github.com/favorodera/eslint-config/pull/47))

### ❤️ Contributors

- Favour  Emeka ([@favorodera](https://github.com/favorodera))
- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.1.0...v3.2.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v3.1.0...v3.2.0)

### Fixed

- **rules:** Move codeInMarkdown to run last ([ad79876](https://github.com/favorodera/eslint-config/commit/ad79876))

  - Ensures markdown rules run after all other builders

- **tailwind:** Remove custom selector settings ([0717e1a](https://github.com/favorodera/eslint-config/commit/0717e1a))

  - Remove custom selector definitions for tailwind
  - Rely on default plugin configuration

- **unicorn:** Disable prefer-ternary rule ([0a77cef](https://github.com/favorodera/eslint-config/commit/0a77cef))

  - turn off rule to avoid forced ternary syntax

- **rules:** Reorder and adjust ESLint rules ([95266d7](https://github.com/favorodera/eslint-config/commit/95266d7))

  - Relocates unicode-bom rule in `code-in-markdown`
  - Reorders jsdoc/require-jsdoc rule in `code-in-markdown`
  - Moves unicorn/prefer-ternary in `unicorn` config
  - Adjusts package.json files array for clarity

- **tailwind:** Import missing Selectors type ([43e0a02](https://github.com/favorodera/eslint-config/commit/43e0a02))

  - add type import for tailwind rule configuration


### Styling

- **markdown:** Remove rule category comments ([9f35e38](https://github.com/favorodera/eslint-config/commit/9f35e38))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.0.0...v3.1.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v3.0.0...v3.1.0)

### Refactors

- **exports:** Disable auto exports in tsdown ([19507fc](https://github.com/favorodera/eslint-config/commit/19507fc))

  - Prevent build tool from overwriting exports field

- **package:** Simplify files array in package.json ([f63d18d](https://github.com/favorodera/eslint-config/commit/f63d18d))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v2.0.1...v3.0.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v2.0.1...v3.0.0)

### Added

- **import:** Add rules for consistent imports ([a3192b1](https://github.com/favorodera/eslint-config/commit/a3192b1))

  - Enforce cleaner module structure and exports
  - Disallow duplicate imports and mutable exports

- **css): add CSS linting configuration and rules feat(imports): implement imports linting configuration and rules refactor(ignores): update ignores function to return PromisedTypedConfigFlatItemArray chore(globs:** Clean up ignored glob patterns ([9435285](https://github.com/favorodera/eslint-config/commit/9435285))
- Add core javascript and typescript linting configurations; improve css and imports config comments ([96ff4d0](https://github.com/favorodera/eslint-config/commit/96ff4d0))
- **typescript:** Add prefer lint rules ([33473f7](https://github.com/favorodera/eslint-config/commit/33473f7))

  - Enforce modern TypeScript best practices
  - Improve code quality and consistency

- **typescript:** Enable additional strict lint rules ([ff965df](https://github.com/favorodera/eslint-config/commit/ff965df))

  - Enforce safer enum members and signature merging
  - Disallow legacy triple-slash references

- **config:** Add unused-imports rule setup ([4d88cd5](https://github.com/favorodera/eslint-config/commit/4d88cd5))

  - Add unused-imports plugin for ESLint config
  - Replace ts/no-unused-vars with unused-imports
  - Support vueGlob files in typescript config
  - Expose unusedImports option in defineConfig

- Introduce optional Perfectionist config ([5034d96](https://github.com/favorodera/eslint-config/commit/5034d96))

  - Integrate optional sorting rules for improved code consistency
  - Refactor internal config loading for better maintainability
  - Reorder setup plugins to load after rules
  - Enhance type definition for boolean options

- **tailwind:** Add Tailwind CSS linting support ([03fb1ff](https://github.com/favorodera/eslint-config/commit/03fb1ff))

  - Add Tailwind CSS config using better-tailwindcss
  - Integrate tailwind config into main config options
  - Refactor perfectionist options and shared types

- **tailwind:** Add custom callee selectors ([65237fc](https://github.com/favorodera/eslint-config/commit/65237fc))

  - Support class detection in computed and config
  - Preserve default better-tailwindcss selectors

- **tailwind:** Add rules for class ordering and validation ([c390ae0](https://github.com/favorodera/eslint-config/commit/c390ae0))

  - Enforce class order, variant order, and wrapping
  - Prevent duplicate, conflicting, and unknown classes

- **stylistic:** Add ESLint stylistic rules ([c5312e7](https://github.com/favorodera/eslint-config/commit/c5312e7))

  - Add stylistic plugin configuration and options
  - Format codebase using updated stylistic rules

- **markdown:** Add code block linting config ([27c3e4d](https://github.com/favorodera/eslint-config/commit/27c3e4d))

  - Disable strict rules inside markdown code blocks
  - Expose codeInMarkdown option in defineConfig

- **markdown:** Add markdown linting config ([a6d4450](https://github.com/favorodera/eslint-config/commit/a6d4450))

  - Add ESLint rules for CommonMark and GFM
  - Expose markdown linting option in main setup
  - Standardize default options resolution pattern

- **vue:** Add Vue ESLint flat config ([60fc7f0](https://github.com/favorodera/eslint-config/commit/60fc7f0))

  - Add linting rules and processor for Vue SFCs
  - Add Vue compiler macros as readonly globals

- **config:** Add a11y rule set and use presets ([feb5561](https://github.com/favorodera/eslint-config/commit/feb5561))

  - Add Vue accessibility linting support
  - Extend recommended rule presets across configs
  - Ensure setup blocks load before rule blocks
  - Add utility to extract rules from flat configs
  - Fix plugin rename mapping for import-lite

- **config:** Add Node.js linting support ([fe30600](https://github.com/favorodera/eslint-config/commit/fe30600))

  - Add node config using eslint-plugin-n
  - Export node option in defineConfig
  - Fix incorrect config name and clean up a11y setup

- **config:** Add jsonc support and integrate vue a11y ([d7ea7da](https://github.com/favorodera/eslint-config/commit/d7ea7da))

  - Add flat config for JSON, JSON5, and JSONC
  - Move accessibility rules into Vue config option

- **config:** Add new lint groups and JSDoc ([c029466](https://github.com/favorodera/eslint-config/commit/c029466))

  - Add jsdoc, pnpm, unicorn, vitest, and yaml rules
  - Support enhanced CSS linting configurations
  - Improve developer DX with comprehensive JSDoc annotations
  - Update build targets and workspace test coverage

- **relizy:** Add Google Gemini AI provider ([8204806](https://github.com/favorodera/eslint-config/commit/8204806))

  - Add AI SDK packages to workspace catalog
  - Set up Gemini model in relizy config
  - Clean up duplicate PR template items


### Fixed

- **deps:** Lock vitest and eslint-cssicorn versions ([d14de6c](https://github.com/favorodera/eslint-config/commit/d14de6c))

  - Ensure compatibility with ecosystem
  - Downgrade vitest packages to 5.0.3
  - Downgrade eslint-cssicorn to 0.1.0


### Refactors

- **config:** Streamline config presets and rename factory ([537cec4](https://github.com/favorodera/eslint-config/commit/537cec4))

  - Replace factory with defineConfig entry point
  - Simplify configuration presets and typegen
  - Update CI scripts and engine requirements

- **rules:** Migrate overlapping rules to typescript ([0826d7d](https://github.com/favorodera/eslint-config/commit/0826d7d))

  - delegate shared rules from js to typescript
  - configure comprehensive typescript rule set

- **configs:** Move rules to typescript config ([b65e414](https://github.com/favorodera/eslint-config/commit/b65e414))

  - Avoid false positives by using TS equivalents
  - Add wrapper object types rule for TypeScript

- **types:** Modernize array syntax and linting ([7ba1e04](https://github.com/favorodera/eslint-config/commit/7ba1e04))

  - Simplify type definitions with array shorthand
  - Adjust eslint rules to allow numeric literals
  - Harmonize callback formatting in tests and scripts

- **ts:** Rename plugin prefix to typescript ([0327643](https://github.com/favorodera/eslint-config/commit/0327643))

  - Rename @typescript-eslint plugin prefix
  - Update rule names across config files
  - Update README and contribution docs


### Chores

- **pnpm:** Update package manager to v12.14.0 ([0941db8](https://github.com/favorodera/eslint-config/commit/0941db8))

  - update pnpm engine requirement to >=12.0.0
  - update lockfile for pnpm v12

- Update eslint rules and release workflows ([8be2ed2](https://github.com/favorodera/eslint-config/commit/8be2ed2))

  - Add comprehensive standard JavaScript lint rules
  - Refactor release workflows and CI setup
  - Clean up repo settings and issue templates

- **eslint:** Remove dump directory from ignores ([0bc0d18](https://github.com/favorodera/eslint-config/commit/0bc0d18))
- **config:** Update AI model configuration ([12ecef5](https://github.com/favorodera/eslint-config/commit/12ecef5))

  - Switch to gemini-3.5-flash-lite
  - Increase reasoning level to improve quality


### Tests

- Remove tests for omitted utility function ([96f04f1](https://github.com/favorodera/eslint-config/commit/96f04f1))

  - Remove tests for unused omit utility function
  - Clean up unused eslint-disable comment


### Styling

- Sort node config imports and options ([21c5289](https://github.com/favorodera/eslint-config/commit/21c5289))

  - Reorder node imports and options alphabetically
  - Remove obsolete dump directory from gitignore

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v2.0.0...v2.0.1

[compare changes](https://github.com/favorodera/eslint-config/compare/v2.0.0...v2.0.1)

### Chores

- **pnpm:** Remove esbuild allowBuilds setting ([a73caef](https://github.com/favorodera/eslint-config/commit/a73caef))

  - Remove esbuild build permission from pnpm config

- **pnpm:** Remove esbuild allowBuilds setting ([#32](https://github.com/favorodera/eslint-config/pull/32))

### ❤️ Contributors

- Favour  Emeka <favorodera@gmail.com>
- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.4.0...v2.0.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.4.0...v2.0.0)

### Added

- **css:** Add CSS linting configuration ([994c11b](https://github.com/favorodera/eslint-config/commit/994c11b))

  - Add @eslint/css and eslint-cssicorn integration
  - Enable Tailwind CSS v4 syntax support for CSS
  - Update globs and factory options for CSS files
  - Bump eslint-plugin-unicorn dependency


### Styling

- Sort imports and properties alphabetically ([f70137b](https://github.com/favorodera/eslint-config/commit/f70137b))

  - reorder css import and config mapping in factory
  - clean up formatting in css config and package.json

- **css:** Add missing trailing comma ([60a8123](https://github.com/favorodera/eslint-config/commit/60a8123))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.3.0...v1.4.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.3.0...v1.4.0)

### Refactors

- **config:** Clean up workspace and pnpm rules ([ee39c24](https://github.com/favorodera/eslint-config/commit/ee39c24))

  - pass ignores directly into factory function
  - trim unnecessary build allowances in pnpm config
  - clean up workspace settings and sort catalog


### Chores

- Configure vscode and simplify pnpm catalog ([9800f8e](https://github.com/favorodera/eslint-config/commit/9800f8e))

  - add recommended extensions and settings for vscode
  - consolidate named catalogs into default catalog
  - sort unicorn rule definitions

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.2.1...v1.3.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.2.1...v1.3.0)

No relevant changes for this release


## v1.1.3...v1.2.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.1.3...v1.2.0)

### Fixed

- **pnpm:** Exclude optional and peer dependencies ([c996e5b](https://github.com/favorodera/eslint-config/commit/c996e5b))

  - Skip validation for peer and optional dependencies

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.1.2...v1.1.3

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.1.2...v1.1.3)

### Styling

- **package:** Inline files array formatting ([50bf505](https://github.com/favorodera/eslint-config/commit/50bf505))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.1.1...v1.1.2

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.1.1...v1.1.2)

### Chores

- **config:** Update eslint rules and build setup ([374e2d0](https://github.com/favorodera/eslint-config/commit/374e2d0))

  - Disable no-continue rule in disabled config
  - Adjust stylistic and unicorn rule options
  - Remove native-preview dev dependency
  - Update tsdown bundler configuration

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.1.0...v1.1.1

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.1.0...v1.1.1)

### Chores

- **disables:** Disable node/no-process-exit rule ([0389330](https://github.com/favorodera/eslint-config/commit/0389330))

  - Allow process.exit without linting errors
  - Reformat files array in package.json

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.0.4...v1.1.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.0.4...v1.1.0)

### Chores

- **scripts:** Reorder ready script to build at the end ([32c4f39](https://github.com/favorodera/eslint-config/commit/32c4f39))

  - Ensure linting and tests pass before building
  - Prevent build execution if verification fails

- Update dependencies, configs, and CI workflows ([0afe053](https://github.com/favorodera/eslint-config/commit/0afe053))

  - update dependencies and catalog versions
  - convert issue templates to YAML forms
  - adjust CI and release workflow pipelines
  - update eslint rules and vitest configuration

- **scripts:** Streamline rule types generation ([983c682](https://github.com/favorodera/eslint-config/commit/983c682))

  - Rename type generation script for brevity
  - Run type generation before typecheck to prevent errors

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.0.3...v1.0.4

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.0.3...v1.0.4)

### Added

- **vue:** Update accessibility rules for forms ([6bdba1d](https://github.com/favorodera/eslint-config/commit/6bdba1d))

  - Add form-control-has-label and label-has-for rules
  - Remove deprecated no-onchange rule


### Chores

- **config:** Improve formatting and rule sorting ([1e1b149](https://github.com/favorodera/eslint-config/commit/1e1b149))

  - Consolidate package.json file array
  - Reorder node rules for consistency

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.0.2...v1.0.3

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.0.2...v1.0.3)

### Added

- **config:** Disable node/no-extraneous-import ([2e6f65a](https://github.com/favorodera/eslint-config/commit/2e6f65a))

  - Prevent false positives for extraneous imports
  - Allow imports not defined in package.json


### Refactors

- **disables:** Remove yaml frontmatter configuration ([7734ff9](https://github.com/favorodera/eslint-config/commit/7734ff9))

  - drop frontmatter option from markdown config
  - simplify language options for markdown files

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.0.1...v1.0.2

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.0.1...v1.0.2)

### Fixed

- **pnpm:** Disable autofix for json-valid-catalog ([4214ffa](https://github.com/favorodera/eslint-config/commit/4214ffa))

  - prevent unexpected modifications to catalog files

- **pnpm:** Disable automatic catalog enforcement fix ([869ac92](https://github.com/favorodera/eslint-config/commit/869ac92))

  - Prevent unintended modifications to dependency files

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v1.0.0...v1.0.1

[compare changes](https://github.com/favorodera/eslint-config/compare/v1.0.0...v1.0.1)

### Refactors

- **config:** Centralize rule overrides ([cb90530](https://github.com/favorodera/eslint-config/commit/cb90530))

  - Create disables.ts for centralized rule overrides
  - Remove scattered disable configs from sub-modules
  - Append disables to factory composer chain
  - Update codeInMdGlob pattern
  - Clean up issue template formatting


### Documentation

- **template:** Update project name in bug report ([71c5c46](https://github.com/favorodera/eslint-config/commit/71c5c46))

### Chores

- **renovate:** Simplify configuration to base preset ([efa5f45](https://github.com/favorodera/eslint-config/commit/efa5f45))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.1.4...v1.0.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.1.4...v1.0.0)

### Added

- **utils:** Export omit utility function ([857cb87](https://github.com/favorodera/eslint-config/commit/857cb87))
- **utils:** Add omit utility function ([378744d](https://github.com/favorodera/eslint-config/commit/378744d))

  - implement omit function to remove object keys
  - support generic types for target and keys

- **pnpm:** Add allowBuilds settings for packages ([823e557](https://github.com/favorodera/eslint-config/commit/823e557))

  - Add allowBuilds for essential dependencies
  - Enable build permissions for native modules

- **vue:** Integrate vuejs-accessibility plugin ([0a94426](https://github.com/favorodera/eslint-config/commit/0a94426))

  - add eslint-plugin-vuejs-accessibility
  - implement accessibility rules and configuration
  - restructure vue config to support plugin base settings

- **factory:** Add vue accessibility support ([38dff76](https://github.com/favorodera/eslint-config/commit/38dff76))

  - Update vue config documentation
  - Include eslint-plugin-vuejs-accessibility


### Refactors

- **factory:** Simplify config options to boolean flags ([b56ff10](https://github.com/favorodera/eslint-config/commit/b56ff10))

  - Remove config option types for core plugins
  - Clean up imports in factory module
  - Register vue-a11y alias in config naming map

- **imports:** Simplify config construction ([b82c678](https://github.com/favorodera/eslint-config/commit/b82c678))

  - remove unused options and dependencies
  - simplify recommended rules extraction
  - spread base config properties directly

- **javascript:** Simplify config and update rules ([545fec6](https://github.com/favorodera/eslint-config/commit/545fec6))

  - Remove unused options and defu dependency
  - Simplify internal rule configuration
  - Update array-callback-return rule options
  - Add getter-return rule configuration

- **jsdoc:** Simplify config structure and options ([2cc09b5](https://github.com/favorodera/eslint-config/commit/2cc09b5))

  - remove unused JSDocConfigOptions
  - decouple recommended and stylistic configs
  - improve rule inheritance and merging logic

- **jsonc:** Simplify configuration structure ([9ca0378](https://github.com/favorodera/eslint-config/commit/9ca0378))

  - remove unused options and defu dependency
  - hardcode file globs within the function
  - remove support for custom overrides

- **markdown:** Simplify configuration logic ([2d9bd5b](https://github.com/favorodera/eslint-config/commit/2d9bd5b))

  - remove unused shared options and files property
  - refactor rules extraction from recommended config
  - simplify plugin setup and rule application

- **node:** Simplify node config implementation ([bd74697](https://github.com/favorodera/eslint-config/commit/bd74697))

  - remove unused options and dependencies
  - adopt native plugin configuration structure
  - clean up file globbing and rule definitions

- **perfectionist:** Flatten configuration options ([deb5831](https://github.com/favorodera/eslint-config/commit/deb5831))

  - Flatten PerfectionistConfigOptions structure
  - Remove SharedOptions inheritance
  - Simplify rule resolution and plugin settings
  - Update defaults and plugin integration logic

- **stylistic:** Simplify configuration logic ([3c93e27](https://github.com/favorodera/eslint-config/commit/3c93e27))

  - Flatten StylisticConfigOptions structure
  - Remove unnecessary SharedOptions dependency
  - Refactor rule application to omit extra keys

- **tailwind:** Simplify configuration structure ([c5dc287](https://github.com/favorodera/eslint-config/commit/c5dc287))

  - Flatten TailwindConfigOptions interface
  - Refactor rule resolution logic
  - Update settings injection in config items

- **test:** Simplify test config implementation ([ebde81e](https://github.com/favorodera/eslint-config/commit/ebde81e))

  - remove unused options and defu dependency
  - use recommended config directly
  - clean up plugin rule extraction

- **typescript:** Simplify config construction ([1f210fe](https://github.com/favorodera/eslint-config/commit/1f210fe))

  - Remove unused options and defu dependency
  - Extract rules from typescript-eslint config
  - Merge base, strict, and stylistic rules manually

- **unicorn:** Simplify config structure ([3e382de](https://github.com/favorodera/eslint-config/commit/3e382de))

  - remove unused options and dependencies
  - adopt native plugin config merging
  - clean up internal rule configuration

- **unused-imports:** Simplify config structure ([4876099](https://github.com/favorodera/eslint-config/commit/4876099))

  - remove unused options and defu dependency
  - hardcode file globs for consistency
  - simplify function signature

- **yaml:** Simplify config structure ([b18f731](https://github.com/favorodera/eslint-config/commit/b18f731))

  - remove unused options parameter
  - refactor plugin configuration logic
  - update rule extraction and application


### Documentation

- **readme:** Update npm downloads badge to total count ([14f22dc](https://github.com/favorodera/eslint-config/commit/14f22dc))
- **readme:** Flatten stylistic configuration structure ([7352379](https://github.com/favorodera/eslint-config/commit/7352379))

  - Simplify stylistic settings in example
  - Remove unnecessary settings wrapper

- **readme:** Add vuejs-accessibility plugin info ([6c7297c](https://github.com/favorodera/eslint-config/commit/6c7297c))

  - Update Vue section in documentation
  - Include eslint-plugin-vuejs-accessibility

- **vue:** Update documentation for accessibility linting ([3d0800c](https://github.com/favorodera/eslint-config/commit/3d0800c))

### Styling

- **package:** Reformat files array for consistency ([4d078bc](https://github.com/favorodera/eslint-config/commit/4d078bc))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.1.3...v0.1.4

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.1.3...v0.1.4)

### Refactors

- **markdown:** Consolidate configuration objects ([a82aaac](https://github.com/favorodera/eslint-config/commit/a82aaac))

  - merge processor into rules configuration
  - remove redundant configuration object

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.1.2...v0.1.3

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.1.2...v0.1.3)

### Refactors

- **markdown:** Decouple processor and rules ([4cd9c70](https://github.com/favorodera/eslint-config/commit/4cd9c70))

  - Split markdown config into separate processor and parser blocks
  - Improve rule configuration structure

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.1.1...v0.1.2

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.1.1...v0.1.2)

### Added

- **configs:** Update jsdoc and markdown rules ([5fce15c](https://github.com/favorodera/eslint-config/commit/5fce15c))

  - add jsdoc/lines-before-block rule
  - disable unicode-bom in markdown
  - disable vue/no-unused-vars in markdown

- **markdown:** Add frontmatter support and disable jsdoc ([d1af7c1](https://github.com/favorodera/eslint-config/commit/d1af7c1))

  - enable yaml frontmatter in markdown processing
  - disable jsdoc requirement for markdown files


### Fixed

- **globs:** Update codeInMdGlob pattern ([a72b5a0](https://github.com/favorodera/eslint-config/commit/a72b5a0))

  - fix glob to match code blocks in root of md files

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.1.0...v0.1.1

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.1.0...v0.1.1)

### Refactors

- **config:** Update linting and plugin settings ([db3fb40](https://github.com/favorodera/eslint-config/commit/db3fb40))

  - Update tailwind plugin setting key
  - Reorder unicorn rules
  - Format package.json files array

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.19...v0.1.0

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.19...v0.1.0)

### Fixed

- **tailwind:** Rename tailwindcss setting to tailwind ([0fef4c9](https://github.com/favorodera/eslint-config/commit/0fef4c9))

### Documentation

- **readme:** Add npm downloads badge ([995ee77](https://github.com/favorodera/eslint-config/commit/995ee77))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.18...v0.0.19

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.18...v0.0.19)

### Added

- **configs:** Enable test/no-hooks rule ([531f33e](https://github.com/favorodera/eslint-config/commit/531f33e))

  - Enable test/no-hooks rule globally
  - Remove local override disabling the rule


### Fixed

- **vue:** Remove vue/require-explicit-slots rule ([b3d0711](https://github.com/favorodera/eslint-config/commit/b3d0711))

### Refactors

- **configs:** Disable test/no-hooks rule ([7c264c3](https://github.com/favorodera/eslint-config/commit/7c264c3))

  - Move test/no-hooks rule to off
  - Allow usage of hooks in test files

- **eslint:** Remove no-duplicate-imports rule ([528a2fc](https://github.com/favorodera/eslint-config/commit/528a2fc))

  - remove duplicate imports rule from config

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.17...v0.0.18

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.17...v0.0.18)

### Refactors

- **eslint:** Move process-exit rule to unicorn ([f2369ee](https://github.com/favorodera/eslint-config/commit/f2369ee))

  - Disable no-process-exit in node config
  - Enable no-process-exit in unicorn config

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.16...v0.0.17

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.16...v0.0.17)

### Refactors

- **eslint:** Update rules and configurations ([058aed5](https://github.com/favorodera/eslint-config/commit/058aed5))

  - Reorder javascript rules for better organization
  - Disable unicorn/prevent-abbreviations
  - Disable node/no-process-exit
  - Fix whitespace in eslint.config.ts

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.15...v0.0.16

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.15...v0.0.16)

### Refactors

- **unicorn:** Update abbreviation allowlist ([75b2829](https://github.com/favorodera/eslint-config/commit/75b2829))

  - migrate allowList to ignore regex patterns
  - support variations of prop and util abbreviations

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.14...v0.0.15

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.14...v0.0.15)

### Added

- **unicorn:** Add props and utils to allowList ([58696b9](https://github.com/favorodera/eslint-config/commit/58696b9))

  - update unicorn config rules
  - allow abbreviations for props and utils

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.13...v0.0.14

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.13...v0.0.14)

### Refactors

- **config:** Update package files and vue rules ([e8a69ae](https://github.com/favorodera/eslint-config/commit/e8a69ae))

  - format package.json files array
  - remove vue/require-macro-variable-name rule

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.12...v0.0.13

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.12...v0.0.13)

### Documentation

- **readme:** Add documentation for config composition ([3bf5b0c](https://github.com/favorodera/eslint-config/commit/3bf5b0c))

  - Explain factory return type and composition
  - Add code examples for append and overrides
  - Minor formatting cleanup in package.json

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.11...v0.0.12

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.11...v0.0.12)

### Added

- **imports:** Enable prefer-inline for no-duplicates ([c376d66](https://github.com/favorodera/eslint-config/commit/c376d66))

### Refactors

- **imports:** Extract unused-imports to separate config ([28789c2](https://github.com/favorodera/eslint-config/commit/28789c2))

  - Move unused-imports logic to a new module
  - Add dedicated unusedImports option to factory
  - Update factory to include unusedImports config
  - Update README documentation

- **config:** Update jsdoc rules and formatting ([48f470e](https://github.com/favorodera/eslint-config/commit/48f470e))

  - update jsdoc rule set to improve validation
  - set stricter error levels for jsdoc linting
  - reorder jsdoc configuration properties
  - fix minor documentation alignment in perfectionist

- **config:** Simplify eslint rules and optimize build ([11283e8](https://github.com/favorodera/eslint-config/commit/11283e8))

  - update javascript eslint rules
  - set node memory limit in workspace
  - clean up type imports and exports


### Styling

- **config:** Cleanup formatting in package and ignores ([b80891a](https://github.com/favorodera/eslint-config/commit/b80891a))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.10...v0.0.11

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.10...v0.0.11)

### Added

- **pnpm:** Configure package.json field sorting and validation ([5933224](https://github.com/favorodera/eslint-config/commit/5933224))

  - Add dependency fields to sort-package-json
  - Enable pnpm/yaml-valid-packages rule

- **jsonc:** Update rules and configuration ([5d47aff](https://github.com/favorodera/eslint-config/commit/5d47aff))

  - Enable additional jsonc formatting rules
  - Disable irregular whitespace rule for jsonc
  - Refactor package and tsconfig formatting


### Refactors

- **configs:** Improve code style and organization ([86684be](https://github.com/favorodera/eslint-config/commit/86684be))

  - standardize import ordering across files
  - refactor perfectionist config settings
  - update stylistic and tailwind rule configurations
  - clean up comments in factory and utils

- **node:** Update rules and configuration ([79c4e43](https://github.com/favorodera/eslint-config/commit/79c4e43))

  - switch to recommended-module config
  - enable strict node plugin rules
  - add node/prefer-node-protocol
  - disable missing import rules for ts and vue
  - remove redundant process override in test config

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.9...v0.0.10

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.9...v0.0.10)

### Added

- **stylistic:** Add additional style linting rules ([2574e37](https://github.com/favorodera/eslint-config/commit/2574e37))

  - Add braceStyle option to defaults
  - Enable various stylistic rule constraints


### Styling

- **lint:** Apply consistent multiline formatting ([985d088](https://github.com/favorodera/eslint-config/commit/985d088))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.8...v0.0.9

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.8...v0.0.9)

### Added

- **config:** Update tailwind linting rules ([ed46b3e](https://github.com/favorodera/eslint-config/commit/ed46b3e))

  - Enforce consistent class and variant order
  - Enable logical properties enforcement
  - Disable shorthand and variable syntax checks

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.7...v0.0.8

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.7...v0.0.8)

### Added

- **config:** Update typescript rules and strictness ([f413056](https://github.com/favorodera/eslint-config/commit/f413056))

  - Add stylistic config to base rules
  - Add additional typescript linting rules
  - Remove specific rule configurations

- **test:** Add comprehensive vitest linting rules ([1a4a262](https://github.com/favorodera/eslint-config/commit/1a4a262))

  - update test configuration to include new rules
  - standardize test glob pattern
  - refactor test files to use it instead of test


### Refactors

- **package:** Simplify exports to esm only ([b44fef3](https://github.com/favorodera/eslint-config/commit/b44fef3))

  - remove cjs support from package exports
  - update tsdown config to remove cjs format

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.6...v0.0.7

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.6...v0.0.7)

### Added

- **vue:** Update and expand linting rules ([b8f01fe](https://github.com/favorodera/eslint-config/commit/b8f01fe))

  - Update base rules to recommended-error
  - Add comprehensive vue linting rules
  - Improve code consistency and standards
  - Fix spacing in yaml config

- **exports:** Export glob patterns from index ([4f4f489](https://github.com/favorodera/eslint-config/commit/4f4f489))

### Refactors

- **yaml:** Update config and simplify rules ([e905e25](https://github.com/favorodera/eslint-config/commit/e905e25))

  - Switch from recommended to standard config
  - Remove redundant yaml rules
  - Add require-string-key rule

- **eslint:** Update unicorn config and rules ([d281041](https://github.com/favorodera/eslint-config/commit/d281041))

  - Switch to recommended unicorn config
  - Disable unicorn/prevent-abbreviations
  - Disable unicorn/filename-case
  - Clean up redundant rule definitions

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.5...v0.0.6

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.5...v0.0.6)

### Added

- **config:** Add yaml linting support ([0b48491](https://github.com/favorodera/eslint-config/commit/0b48491))

  - Add eslint-plugin-yml and yaml-eslint-parser
  - Implement new yaml configuration factory
  - Update factory to include yaml support
  - Expand base javascript linting rules

- **pnpm:** Add support for pnpm workspace linting ([9dbe73d](https://github.com/favorodera/eslint-config/commit/9dbe73d))

  - Add eslint-plugin-pnpm configuration
  - Migrate package dependencies to pnpm catalogs
  - Integrate pnpm rules into the factory
  - Update pnpm-workspace.yaml with catalog definitions

- **test:** Add Vitest linting support ([fa8b826](https://github.com/favorodera/eslint-config/commit/fa8b826))

  - Add @vitest/eslint-plugin for test linting
  - Implement test configuration factory
  - Define test file glob patterns
  - Add test:watch script to package.json
  - Expand factory tests to verify configuration


### Refactors

- **index:** Export extractRules and simplify imports ([df5fd1c](https://github.com/favorodera/eslint-config/commit/df5fd1c))

  - Export extractRules from entry point
  - Simplify entry path in eslint.config.ts

- **yaml:** Rename plugin to yaml and add pnpm-workspace support ([7a1ba93](https://github.com/favorodera/eslint-config/commit/7a1ba93))

  - Rename yml plugin prefix to yaml
  - Add pnpm-workspace.yaml linting support
  - Implement key sorting for pnpm-workspace.yaml


### Documentation

- **readme:** Update code block language to typescript ([e459d2c](https://github.com/favorodera/eslint-config/commit/e459d2c))

### Chores

- Add licence to the project ([ddafe59](https://github.com/favorodera/eslint-config/commit/ddafe59))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))
- Favour  Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.4...v0.0.5

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.4...v0.0.5)

### Added

- **config:** Add perfectionist and unicorn support ([1be53ee](https://github.com/favorodera/eslint-config/commit/1be53ee))

  - Add perfectionist for auto-sorting code
  - Add unicorn for best practice rules
  - Update factory with new modules
  - Refactor existing configs for consistency

- **node:** Add node.js linting configuration ([0a6990d](https://github.com/favorodera/eslint-config/commit/0a6990d))

  - create node config module
  - integrate node rules via eslint-plugin-n
  - expose node configuration in factory


### Refactors

- **config:** Group imports and update rule style ([9038ad0](https://github.com/favorodera/eslint-config/commit/9038ad0))

  - consolidate import statements in factory
  - update consistent-type-specifier-style rule


### Documentation

- **factory:** Add missing newline in JSDoc comment ([658bd94](https://github.com/favorodera/eslint-config/commit/658bd94))
- **readme:** Add new supported plugins to features list ([7a914c8](https://github.com/favorodera/eslint-config/commit/7a914c8))

  - Add unicorn, perfectionist, and node plugins

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.3...v0.0.4

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.3...v0.0.4)

### Added

- **config:** Add JSDoc support and improve documentation ([4370bc7](https://github.com/favorodera/eslint-config/commit/4370bc7))

  - Add JSDoc linting configuration
  - Install eslint-plugin-jsdoc
  - Add TSDoc comments to public utilities
  - Update README with project features and usage

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.2...v0.0.3

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.2...v0.0.3)

### Added

- Add jsonc support and dev inspector ([efc0652](https://github.com/favorodera/eslint-config/commit/efc0652))

  - Add jsonc configuration with standard rules
  - Integrate jsonc into factory
  - Update scripts to include eslint config inspector
  - Add concurrently for development workflow
  - Refactor config rules extraction for consistency

- **jsonc:** Add sorting rules for package.json and tsconfig.json ([aaceed5](https://github.com/favorodera/eslint-config/commit/aaceed5))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.1...v0.0.2

[compare changes](https://github.com/favorodera/eslint-config/compare/v0.0.1...v0.0.2)

### Refactors

- **factory:** Simplify configuration and plugin handling ([af0e923](https://github.com/favorodera/eslint-config/commit/af0e923))

  - remove unused comments config and presets
  - switch to eslint-flat-config-utils for plugin renaming
  - unify module import utility
  - optimize config composition and rule inheritance
  - update glob patterns and factory defaults

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v0.0.0...v0.0.1

[compare changes](https://github.com/favorodera/eslint-config/compare/73447b8c21af27d21014ce495a551e74e524a585...v0.0.1)

### Added

- **deps:** Add tailwind and vue eslint plugins ([ed848c9](https://github.com/favorodera/eslint-config/commit/ed848c9))

  - add tailwind and vue eslint dependencies
  - implement flat config factory
  - update package dependencies and lockfile

- **config:** Implement rule type generation and structure ([fa4a429](https://github.com/favorodera/eslint-config/commit/fa4a429))

  - Add eslint-typegen for rule type safety
  - Configure script to generate rules.d.ts
  - Organize source structure with config presets
  - Add ignore patterns and glob utilities
  - Refactor factory to support modular configurations

- **core:** Modularize and refactor configuration factory ([fe4a11c](https://github.com/favorodera/eslint-config/commit/fe4a11c))

  - Add stylistic configuration support
  - Implement plugin renaming strategy
  - Update preset options and export structure
  - Reorganize internal types and utilities
  - Add funding information to package.json

- **tailwind:** Add tailwind css support ([480d744](https://github.com/favorodera/eslint-config/commit/480d744))

  - implement tailwind configuration and rules
  - add tailwind option to factory
  - update rule types for tailwind
  - update test script to run vitest

- **index:** Export tailwind config and presets ([e316533](https://github.com/favorodera/eslint-config/commit/e316533))

  - Export tailwind config and options
  - Export config presets
  - Export getModuleDefault utility

- **config:** Add support for eslint-comments ([6a444f1](https://github.com/favorodera/eslint-config/commit/6a444f1))

  - Add @eslint-community/eslint-plugin-eslint-comments
  - Create comments configuration preset
  - Integrate comments option into factory
  - Export comments config in index

- **config:** Add import linting support ([51b8787](https://github.com/favorodera/eslint-config/commit/51b8787))

  - Add eslint-plugin-import-lite
  - Implement imports config preset
  - Update factory to support imports option
  - Expose imports config in index

- **markdown:** Add support for markdown linting ([ce7c449](https://github.com/favorodera/eslint-config/commit/ce7c449))

  - add @eslint/markdown dependency
  - implement markdown config preset
  - register markdown in factory
  - add markdown file globs

- **eslint:** Add javascript config and unused imports ([40e210d](https://github.com/favorodera/eslint-config/commit/40e210d))

  - Add javascript config with base rules
  - Integrate eslint-plugin-unused-imports
  - Update factory to support javascript option
  - Standardize glob patterns across configs


### Refactors

- **config:** Cleanup unused utilities and dev script ([95fa68e](https://github.com/favorodera/eslint-config/commit/95fa68e))

  - remove renamePluginInConfigs from utils
  - update dev script to run prebuild
  - comment out outdated typescript rules configuration

- **eslint:** Update rules and typescript config ([d6db559](https://github.com/favorodera/eslint-config/commit/d6db559))

  - Enable typescript-eslint recommended/strict configs
  - Add stylistic, vue, and typescript rule overrides
  - Update ConfigNames type definitions
  - Refactor ConfigOptions to interface

- **typescript:** Migrate to typescript-eslint flat config ([ef20ae1](https://github.com/favorodera/eslint-config/commit/ef20ae1))

  - Remove legacy @typescript-eslint dependencies
  - Manually extract and map rules to ts prefix
  - Update typescript config logic
  - Clean up config type declarations


### Chores

- **gitignore:** Ignore generated rules type definition ([f655842](https://github.com/favorodera/eslint-config/commit/f655842))

  - add src/types/rules.d.ts to gitignore

- **types:** Src/types/rules.d.ts ([50abb19](https://github.com/favorodera/eslint-config/commit/50abb19))
- **scripts:** Reorder build before lint in ready script ([ad881a6](https://github.com/favorodera/eslint-config/commit/ad881a6))
- **project:** Initialize repository configuration ([9d64062](https://github.com/favorodera/eslint-config/commit/9d64062))

  - add github issue and pull request templates
  - set up ci and release workflows
  - add code of conduct and contributing guidelines
  - include funding configuration

- **ci:** Update release workflow secrets ([3ed4950](https://github.com/favorodera/eslint-config/commit/3ed4950))

  - Update GitHub PAT and NPM token secrets

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))
- Favour  Emeka ([@favorodera](https://github.com/favorodera))
