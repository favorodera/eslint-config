import type { SharedOptions, TypedFlatConfigItem } from '../types'
import { codeGlobs } from '../globs'
import { importModule } from '../utils'

/**
 * Creates flat config items for import ordering and import-quality rules.
 * @param options Rule overrides for import linting.
 * @returns Flat config items for this configuration group.
 */
export async function imports(options: SharedOptions): Promise<TypedFlatConfigItem[]> {
  const importsPlugin = await importModule(import('eslint-plugin-import-lite'))

  return [
    {
      name: 'favorodera/imports/setup',
      plugins: { imports: importsPlugin },
    },

    {
      files: codeGlobs,
      name: 'favorodera/imports/rules',
      rules: {
        ...importsPlugin.configs.recommended.rules,

        'imports/consistent-type-specifier-style': [ 'error', 'prefer-top-level' ],
        'imports/first': 'error',
        'imports/newline-after-import': [ 'error', { count: 1 } ],
        'imports/no-duplicates': [ 'error', { 'prefer-inline': true } ],
        'imports/no-mutable-exports': 'error',
        'imports/no-named-default': 'error',

        ...options.overrides,
      },
    },
  ]
}
