import type { SharedOptions, Toggle, TypedFlatConfigItem } from '../types'
import { cssGlob } from '../globs'
import { importModule, resolveOptions } from '../utils'

/** Options for CSS linting and its optional CSSicorn rule set. */
export type CSSOptions = SharedOptions & {
  /**
   * Enables the optional CSSicorn rule set.
   * @default true
   */
  cssicorn?: Toggle
}

/**
 * Creates flat config items for CSS linting.
 * @param options CSS-specific settings and rule overrides.
 * @returns Flat config items for this configuration group.
 */
export async function css(options: CSSOptions): Promise<TypedFlatConfigItem[]> {
  const cssicornOptions = resolveOptions(options.cssicorn)
  const cssLanguage = await loadCSSLanguage()

  const items: TypedFlatConfigItem[] = [
    {
      ...cssLanguage,
      name: 'favorodera/css/setup',
    },

    {
      files: [ cssGlob ],
      name: 'favorodera/css/rules',
      rules: {
        ...cssLanguage.plugins.css.configs.recommended.rules,

        'css/prefer-logical-properties': 'error',
        'css/relative-font-units': 'error',

        ...options.overrides,
      },
    },
  ]

  if (cssicornOptions) {
    const cssicornPlugin = await importModule(import('eslint-cssicorn'))

    items.push(
      {
        name: 'favorodera/css/cssicorn/setup',
        plugins: { cssicorn: cssicornPlugin },
      },

      {
        files: [ cssGlob ],
        name: 'favorodera/css/cssicorn/rules',
        rules: {
          ...cssicornPlugin.configs.recommended.rules,

          ...cssicornOptions.overrides,
        },
      },
    )
  }

  return items
}

/**
 * Loads the CSS language, with Tailwind CSS v4 syntax, for every CSS file.
 *
 * Shared with the `tailwind` group, which also lints CSS files and must work without the `css` group.
 * @returns The CSS plugin and the language settings for CSS files.
 */
export async function loadCSSLanguage(): Promise<TypedFlatConfigItem & { plugins: { css: any } }> {
  const [ cssPlugin, { tailwind4 } ] = await Promise.all([
    importModule(import('@eslint/css')),
    import('tailwind-csstree'),
  ])

  return {
    files: [ cssGlob ],
    language: 'css/css',
    languageOptions: {
      customSyntax: tailwind4,
      tolerant: true,
    },
    plugins: { css: cssPlugin },
  }
}
