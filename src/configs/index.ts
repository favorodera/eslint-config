import type { IgnoresPatterns, Toggle, TypedFlatConfigItem } from '../types'
import { codeInMarkdown } from './code-in-markdown'
import { css, type CSSOptions } from './css'
import { imports } from './imports'
import { javascript } from './javascript'
import { jsdoc } from './jsdoc'
import { jsonc, type JSONCOptions } from './jsonc'
import { markdown, type MarkdownOptions } from './markdown'
import { node } from './node'
import { perfectionist, type PerfectionistOptions } from './perfectionist'
import { pnpm, type PNPMOptions } from './pnpm'
import { stylistic, type StylisticOptions } from './stylistic'
import { tailwind, type TailwindOptions } from './tailwind'
import { typescript } from './typescript'
import { unicorn } from './unicorn'
import { unusedImports } from './unused-imports'
import { vitest } from './vitest'
import { vue, type VueOptions } from './vue'
import { yaml, type YAMLOptions } from './yaml'

/**
 * Options for enabling, disabling, and customizing the configuration groups.
 *
 * Set a group to `true` or `false` to turn it on or off, or pass an options object to
 * turn it on and configure it. A group that is off never loads its plugins.
 * `ignores` is always included.
 */
export interface ConfigOptions {
  /**
   * Lint supported code blocks embedded in Markdown files.
   * @default true
   */
  codeInMarkdown?: Toggle

  /**
   * Configure CSS linting and its optional CSS-specific rules.
   * @default false
   */
  css?: Toggle<CSSOptions>

  /**
   * Additional patterns to ignore, or a callback that receives and returns the default patterns.
   * An array is appended to the defaults; a callback must return the complete list to use.
   * @default Built-in ignore patterns
   */
  ignores?: IgnoresPatterns

  /**
   * Configure import ordering and import-quality rules.
   * @default true
   */
  imports?: Toggle

  /**
   * Configure core JavaScript rules.
   * @default true
   */
  javascript?: Toggle

  /**
   * Configure JSDoc validation and style rules.
   * @default true
   */
  jsdoc?: Toggle

  /**
   * Configure JSON, JSON5, JSONC, package.json, and TypeScript config-file rules.
   * @default true
   */
  jsonc?: Toggle<JSONCOptions>

  /**
   * Configure Markdown linting and Markdown language features.
   * @default true
   */
  markdown?: Toggle<MarkdownOptions>

  /**
   * Configure Node.js-specific linting rules.
   * @default true
   */
  node?: Toggle

  /**
   * Configure sorting rules for objects, imports, and other code structures.
   * @default true
   */
  perfectionist?: Toggle<PerfectionistOptions>

  /**
   * Configure pnpm rules for package.json and pnpm-workspace.yaml.
   * @default true
   */
  pnpm?: Toggle<PNPMOptions>

  /**
   * Configure code style and formatting rules.
   * @default true
   */
  stylistic?: Toggle<StylisticOptions>

  /**
   * Configure Tailwind CSS class validation, ordering, and consistency rules.
   * @default false
   */
  tailwind?: Toggle<TailwindOptions>

  /**
   * Configure TypeScript rules.
   * @default true
   */
  typescript?: Toggle

  /**
   * Configure Unicorn code-quality rules.
   * @default true
   */
  unicorn?: Toggle

  /**
   * Configure unused-import and unused-variable rules.
   * @default true
   */
  unusedImports?: Toggle

  /**
   * Configure Vitest rules for test files.
   * @default false
   */
  vitest?: Toggle

  /**
   * Configure Vue single-file components and optional accessibility rules.
   * @default false
   */
  vue?: Toggle<VueOptions>

  /**
   * Configure YAML linting and pnpm-workspace.yaml key ordering.
   * @default true
   */
  yaml?: Toggle<YAMLOptions>
}

/** Every configuration group by option name, in the order the groups are applied. */
export const configs = {
  css,
  imports,
  javascript,
  jsdoc,
  jsonc,
  markdown,
  node,
  perfectionist,
  pnpm,
  stylistic,
  tailwind,
  typescript,
  unicorn,
  unusedImports,
  vitest,
  vue,
  yaml,

  // Must be last
  codeInMarkdown,
} satisfies Record<Exclude<keyof ConfigOptions, 'ignores'>, (options: never) => Promise<TypedFlatConfigItem[]>>

/** Groups for tools that many projects do not use. They stay off until enabled. */
export const optInConfigs = new Set([ 'css', 'tailwind', 'vitest', 'vue' ])
