import type { Selectors } from 'eslint-plugin-better-tailwindcss/api/types'
import type { SharedOptions, TypedFlatConfigItem } from '../types'
import { codeGlobs, cssGlob } from '../globs'
import { importModule } from '../utils'
import { loadCSSLanguage } from './css'

/** Options for Tailwind CSS linting and plugin settings. */
export type TailwindOptions = SharedOptions & {
  /** Tailwind-aware class detection and reporting settings. */
  settings?: TailwindSettings
}

/**
 * Options for configuring Tailwind CSS linting rules.
 * @see https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/main/docs/settings/settings.md
 */
interface TailwindSettings {
  /** Working directory used to resolve Tailwind config files. */
  cwd?: string

  /**
   * Whether to detect and not report custom component classes (like `card`, `btn`) defined in Tailwind CSS v4.
   * @default true
   */
  detectComponentClasses?: boolean

  /** Path to the CSS entry file (e.g. `src/global.css`), relative to the current working directory. */
  entryPoint?: string

  /**
   * How linting messages are displayed:
   * - `"visual"` – visualizes whitespace/line breaks (default outside CI)
   * - `"compact"` – single-line messages, suitable for CI
   * - `"raw"` – raw information without visualization
   *
   * Defaults to `"visual"`, or `"compact"` in CI environments.
   */
  messageStyle?: 'compact' | 'raw' | 'visual'

  /**
   * Font size of the `<html>` element in pixels (default 16px).
   *
   * Used to determine if arbitrary values can be replaced with predefined sizing scales.
   */
  rootFontSize?: number

  /** Flat list of AST selectors that determine which string literals are linted as Tailwind classes. */
  selectors?: Selectors
}

/**
 * Creates flat config items for Tailwind CSS linting.
 * @param options Tailwind settings and rule overrides.
 * @returns Flat config items for this configuration group.
 */
export async function tailwind(options: TailwindOptions): Promise<TypedFlatConfigItem[]> {
  const [ tailwindPlugin, cssLanguage ] = await Promise.all([
    importModule(import('eslint-plugin-better-tailwindcss')),
    loadCSSLanguage(),
  ])

  return [
    {
      name: 'favorodera/tailwind/setup',
      plugins: { tailwind: tailwindPlugin },
      settings: {
        'better-tailwindcss': { detectComponentClasses: true, ...options.settings },
      },
    },

    {
      ...cssLanguage,
      name: 'favorodera/tailwind/css/setup',
    },

    {
      files: [ cssGlob, ...codeGlobs ],
      name: 'favorodera/tailwind/rules',
      rules: {
        ...tailwindPlugin.configs['recommended-error'].rules,
        ...tailwindPlugin.configs['stylistic-error'].rules,

        'tailwind/enforce-consistent-class-order': [
          'error',
          {
            componentClassOrder: 'asc',
            componentClassPosition: 'start',
            order: 'strict',
            unknownClassOrder: 'asc',
            unknownClassPosition: 'start',
          },
        ],
        'tailwind/enforce-consistent-line-wrapping': [
          'error',
          { group: 'emptyLine' },
        ],
        'tailwind/enforce-consistent-variant-order': 'error',
        'tailwind/enforce-logical-properties': 'error',

        ...options.overrides,
      },
    },
  ]
}
