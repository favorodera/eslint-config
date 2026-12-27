import type { StylisticCustomizeOptions } from '@stylistic/eslint-plugin'
import { defu } from 'defu'
import type { SharedOptions, TypedFlatConfigItem } from '../types'
import { codeGlobs } from '../globs'
import { importModule } from '../utils'

/** Options for Stylistic formatting rules. */
export type StylisticOptions = SharedOptions & {
  /** Options passed to the Stylistic plugin customization helper. */
  settings?: StylisticSettings
}

/** Stylistic customization options, without the plugin name this package sets itself. */
type StylisticSettings = Omit<StylisticCustomizeOptions, 'pluginName'>

/** Code-style settings that differ from the Stylistic plugin's own defaults. */
const defaultSettings: StylisticSettings = {
  arrowParens: true,
  braceStyle: '1tbs',
  jsx: false,
}

/**
 * Creates flat config items for code style and formatting rules.
 * @param options Stylistic settings and rule overrides.
 * @returns Flat config items for this configuration group.
 */
export async function stylistic(options: StylisticOptions): Promise<TypedFlatConfigItem[]> {
  const stylisticPlugin = await importModule(import('@stylistic/eslint-plugin'))

  return [
    {
      name: 'favorodera/stylistic/setup',
      plugins: { stylistic: stylisticPlugin },
    },

    {
      files: codeGlobs,
      name: 'favorodera/stylistic/rules',
      rules: {
        ...stylisticPlugin.configs.customize({ ...defu(options.settings, defaultSettings), pluginName: 'stylistic' }).rules,

        'stylistic/curly-newline': [
          'error',
          'always',
        ],
        'stylistic/function-call-spacing': 'error',
        'stylistic/implicit-arrow-linebreak': 'error',
        'stylistic/linebreak-style': 'error',
        'stylistic/list-style': [
          'error',
          {
            empty: 'ignore',
            multiLine: {
              minItems: 0,
            },
            overrides: {
              '()': {
                singleLine: {
                  spacing: 'never',
                },
              },
              '<>': {
                singleLine: {
                  spacing: 'never',
                },
              },
              '{}': {
                singleLine: {
                  spacing: 'always',
                },
              },
            },
            singleLine: {
              maxItems: Infinity,
              spacing: 'always',
            },
          },
        ],
        'stylistic/multiline-comment-style': 'error',
        'stylistic/newline-per-chained-call': 'error',
        'stylistic/no-confusing-arrow': 'error',
        'stylistic/no-extra-semi': 'error',
        'stylistic/nonblock-statement-body-position': 'error',
        'stylistic/semi-style': 'error',
        'stylistic/switch-colon-spacing': 'error',
        'stylistic/wrap-regex': 'error',

        ...options.overrides,
      },
    },
  ]
}
