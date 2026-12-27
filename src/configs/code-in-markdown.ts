import type { PromisedTypedConfigFlatItemArray, SharedOptions } from '../types'
import { codeInMdGlob } from '../globs'

/**
 * Creates rules for supported code blocks embedded in Markdown files.
 * @param options Shared rule overrides for embedded code.
 * @returns Flat config items for this configuration group.
 */
export async function codeInMarkdown(options: SharedOptions): PromisedTypedConfigFlatItemArray {
  const files = [ codeInMdGlob ]

  return [
    {
      languageOptions: {
        parserOptions: {
          ecmaFeatures: { impliedStrict: true },
        },
      },
      name: 'favorodera/code-in-markdown/setup',
    },

    {
      files,
      name: 'favorodera/code-in-markdown/rules',
      rules: {
        'css/no-invalid-properties': 'off',
        'jsdoc/require-jsdoc': 'off',
        'no-alert': 'off',
        'no-console': 'off',
        'no-continue': 'off',
        'no-labels': 'off',
        'no-lone-blocks': 'off',
        'no-restricted-syntax': 'off',
        'no-undef': 'off',
        'no-unused-expressions': 'off',
        'no-unused-labels': 'off',
        'no-unused-vars': 'off',
        'node/no-extraneous-import': 'off',
        'node/prefer-global/process': 'off',
        'stylistic/comma-dangle': 'off',
        'stylistic/eol-last': 'off',
        'stylistic/line-comment-position': 'off',
        'stylistic/padding-line-between-statements': 'off',
        'tailwind/no-unknown-classes': 'off',
        'typescript/consistent-type-imports': 'off',
        'typescript/explicit-function-return-type': 'off',
        'typescript/no-namespace': 'off',
        'typescript/no-redeclare': 'off',
        'typescript/no-require-imports': 'off',
        'typescript/no-unused-expressions': 'off',
        'typescript/no-unused-vars': 'off',
        'typescript/no-use-before-define': 'off',
        'unicode-bom': 'off',
        'unicorn/max-nested-calls': 'off',
        'unused-imports/no-unused-imports': 'off',
        'unused-imports/no-unused-vars': 'off',
        'vue/no-root-v-if': 'off',
        'vue/no-unused-properties': 'off',
        'vue/no-unused-refs': 'off',
        'vue/no-unused-vars': 'off',

        ...options.overrides,
      },
    },
  ]
}
