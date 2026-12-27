import type { SharedOptions, TypedFlatConfigItem } from '../types'
import { tsGlob, vueGlob } from '../globs'
import { extractRules, importModule } from '../utils'

/**
 * Creates flat config items for TypeScript linting.
 * @param options Rule overrides for TypeScript linting.
 * @returns Flat config items for this configuration group.
 */
export async function typescript(options: SharedOptions): Promise<TypedFlatConfigItem[]> {
  const typescriptPlugin = await importModule(import('typescript-eslint'))

  return [
    {
      languageOptions: {
        parser: typescriptPlugin.parser,
      },
      name: 'favorodera/typescript/setup',
      plugins: { typescript: typescriptPlugin.plugin },
    },

    {
      files: [ tsGlob, vueGlob ],
      name: 'favorodera/typescript/rules',
      rules: {
        ...extractRules(typescriptPlugin.configs.strict),

        'typescript/array-type': 'error',
        'typescript/consistent-type-imports': 'error',
        'typescript/default-param-last': 'error',
        'typescript/method-signature-style': 'error',
        'typescript/no-import-type-side-effects': 'error',
        'typescript/no-redeclare': 'error',
        'typescript/no-unused-vars': 'off',

        ...options.overrides,
      },
    },
  ]
}
