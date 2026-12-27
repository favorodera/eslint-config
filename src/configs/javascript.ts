import globals from 'globals'
import type { SharedOptions, TypedFlatConfigItem } from '../types'
import { codeGlobs } from '../globs'
import { importModule } from '../utils'

/**
 * Creates flat config items for JavaScript linting.
 * @param options Rule overrides for JavaScript linting.
 * @returns Flat config items for this configuration group.
 */
export async function javascript(options: SharedOptions): Promise<TypedFlatConfigItem[]> {
  const javascriptPlugin = await importModule(import('@eslint/js'))

  return [
    {
      languageOptions: {
        ecmaVersion: 'latest',
        globals: {
          ...globals.browser,
          ...globals.node,
        },
        sourceType: 'module',
      },
      linterOptions: {
        reportUnusedDisableDirectives: true,
      },
      name: 'favorodera/javascript/setup',
    },

    {
      files: codeGlobs,
      name: 'favorodera/javascript/rules',
      rules: {

        ...javascriptPlugin.configs.recommended.rules,

        'array-callback-return': [
          'error',
          {
            allowImplicit: true,
            checkForEach: true,
          },
        ],
        'arrow-body-style': 'error',
        'block-scoped-var': 'error',
        'default-case-last': 'error',
        'dot-notation': 'error',
        'eqeqeq': 'error',
        'getter-return': [
          'error',
          {
            allowImplicit: true,
          },
        ],
        'new-cap': 'error',
        'no-alert': 'error',
        'no-array-constructor': 'error',
        'no-await-in-loop': 'error',
        'no-caller': 'error',
        'no-console': 'error',
        'no-constructor-return': 'error',
        'no-else-return': 'error',
        'no-empty': [
          'error',
          { allowEmptyCatch: true },
        ],
        'no-eq-null': 'error',
        'no-eval': 'error',
        'no-extend-native': 'error',
        'no-extra-bind': 'error',
        'no-implied-eval': 'error',
        'no-iterator': 'error',
        'no-labels': [
          'error',
          { allowLoop: false, allowSwitch: false },
        ],
        'no-lone-blocks': 'error',
        'no-loop-func': 'error',
        'no-multi-str': 'error',
        'no-negated-condition': 'error',
        'no-nested-ternary': 'error',
        'no-new': 'error',
        'no-new-func': 'error',
        'no-new-wrappers': 'error',
        'no-object-constructor': 'error',
        'no-octal-escape': 'error',
        'no-param-reassign': 'error',
        'no-promise-executor-return': 'error',
        'no-proto': 'error',
        'no-return-assign': 'error',
        'no-script-url': 'error',
        'no-self-compare': 'error',
        'no-sequences': 'error',
        'no-template-curly-in-string': 'error',
        'no-throw-literal': 'error',
        'no-undef-init': 'error',
        'no-unmodified-loop-condition': 'error',
        'no-unneeded-ternary': [
          'error',
          { defaultAssignment: false },
        ],
        'no-unreachable-loop': 'error',
        'no-unused-expressions': [
          'error',
          {
            allowShortCircuit: true,
            allowTaggedTemplates: true,
            allowTernary: true,
          },
        ],
        'no-unused-vars': 'off',
        'no-use-before-define': [
          'error',
          { classes: false, functions: false },
        ],
        'no-useless-call': 'error',
        'no-useless-computed-key': 'error',
        'no-useless-concat': 'error',
        'no-useless-constructor': 'error',
        'no-useless-rename': 'error',
        'no-useless-return': 'error',
        'object-shorthand': [
          'error',
          'always',
          {
            avoidQuotes: true,
            ignoreConstructors: false,
          },
        ],
        'one-var': [
          'error',
          { initialized: 'never' },
        ],
        'prefer-arrow-callback': [
          'error',
          {
            allowNamedFunctions: false,
            allowUnboundThis: true,
          },
        ],
        'prefer-const': [
          'error',
          {
            destructuring: 'all',
            ignoreReadBeforeAssign: true,
          },
        ],
        'prefer-exponentiation-operator': 'error',
        'prefer-promise-reject-errors': 'error',
        'prefer-regex-literals': [
          'error',
          { disallowRedundantWrapping: true },
        ],
        'prefer-template': 'error',
        'require-atomic-updates': 'error',
        'symbol-description': 'error',
        'unicode-bom': 'error',
        'valid-typeof': [
          'error',
          { requireStringLiterals: true },
        ],
        'vars-on-top': 'error',
        'yoda': 'error',

        ...options.overrides,

      },
    },
  ]
}
