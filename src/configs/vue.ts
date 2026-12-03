import { defu } from 'defu'
import { mergeProcessors } from 'eslint-merge-processors'
import vueBlocksProcessor, { type Options as VueBlocksOptions } from 'eslint-processor-vue-blocks'
import type { BooleanSharedOptions, PromisedTypedConfigFlatItemArray, SharedOptions, TypedFlatConfigItem } from '../types'
import { vueGlob } from '../globs'
import { extractRules, importModule, resolveOptions } from '../utils'

/** Options for Vue single-file component linting and SFC processing. */
export type VueOptions = SharedOptions & {
  /**
   * Enables Vue accessibility rules and their sub-options.
   * @default true
   */
  a11y?: BooleanSharedOptions

  /** Settings for parsing Vue files and processing SFC blocks. */
  settings?: VueSettings
}

/** Settings controlling how Vue single-file components are processed. */
interface VueSettings {
  /**
   * Configuration for extracting and linting custom Single-File Component (SFC) blocks
   * such as `<style>`, `<route>`, or `<i18n>`.
   * Pass `false` to disable block processing, or an options object to customize block matching.
   * @default { blocks: { customBlocks: true, styles: true, template: false } }
   */
  sfcBlocks?: false | VueBlocksOptions
}

/** Default Vue parser, processor, and accessibility settings. */
const vueDefaults = {
  a11y: true,
  overrides: undefined,
  settings: {
    sfcBlocks: {
      blocks: {
        customBlocks: true,
        styles: true,
        template: false,
      },
    },
  },
} satisfies VueOptions

/**
 * Creates flat config items for Vue single-file components.
 * @param options Vue settings and rule overrides.
 * @returns Flat config items for this configuration group.
 */
export async function vue(options: VueOptions): PromisedTypedConfigFlatItemArray {
  const resolvedOptions = defu(options, vueDefaults)
  const enableA11y = resolveOptions(resolvedOptions.a11y, {})

  const [ vuePlugin, typescriptPlugin, vueParser ] = await Promise.all([
    importModule(import('eslint-plugin-vue')),
    importModule(import('typescript-eslint')),
    importModule(import('vue-eslint-parser')),
  ])

  const processor = resolvedOptions.settings.sfcBlocks === false
    ? vuePlugin.processors['.vue']
    : mergeProcessors([
        vueBlocksProcessor(resolvedOptions.settings.sfcBlocks),
        vuePlugin.processors['.vue'],
      ])

  const files = [ vueGlob ]

  const config: TypedFlatConfigItem[] = [
    {
      languageOptions: {
        globals: {
          computed: 'readonly',
          defineEmits: 'readonly',
          defineExpose: 'readonly',
          defineProps: 'readonly',
          onMounted: 'readonly',
          onUnmounted: 'readonly',
          reactive: 'readonly',
          ref: 'readonly',
          shallowReactive: 'readonly',
          shallowRef: 'readonly',
          toRef: 'readonly',
          toRefs: 'readonly',
          watch: 'readonly',
          watchEffect: 'readonly',
        },
      },
      name: 'favorodera/vue/setup',
      plugins: { vue: vuePlugin },
    },

    {
      files,
      languageOptions: {
        parser: vueParser,
        parserOptions: {
          extraFileExtensions: [ '.vue' ],
          parser: typescriptPlugin.parser,
          sourceType: 'module',
        },
      },
      name: 'favorodera/vue/rules',
      processor,
      rules: {
        ...extractRules(vuePlugin.configs['flat/recommended-error']),

        'vue/array-bracket-newline': 'error',
        'vue/array-bracket-spacing': 'error',
        'vue/array-element-newline': [
          'error',
          'consistent',
        ],
        'vue/arrow-spacing': 'error',
        'vue/block-lang': [
          'error',
          { script: { lang: 'ts' } },
        ],
        'vue/block-order': [
          'error',
          {
            order: [
              'script',
              'template',
              'style',
            ],
          },
        ],
        'vue/block-spacing': 'error',
        'vue/block-tag-newline': [
          'error',
          { multiline: 'always', singleline: 'always' },
        ],
        'vue/brace-style': [ 'error', '1tbs' ],
        'vue/comma-dangle': [ 'error', 'always-multiline' ],
        'vue/comma-spacing': 'error',
        'vue/comma-style': 'error',
        'vue/comment-directive': [
          'error',
          { reportUnusedDisableDirectives: true },
        ],
        'vue/define-macros-order': [
          'error',
          {
            defineExposeLast: true,
            order: [
              'defineOptions',
              'definePage',
              'defineSlots',
              'defineProps',
              'defineEmits',
              'defineModel',
            ],
          },
        ],
        'vue/define-props-declaration': [
          'error',
          'type-based',
        ],
        'vue/define-props-destructuring': [
          'error',
          { destructure: 'never' },
        ],
        'vue/dot-notation': 'error',
        'vue/eqeqeq': 'error',
        'vue/func-call-spacing': 'error',
        'vue/html-button-has-type': 'error',
        'vue/html-comment-content-newline': 'error',
        'vue/html-comment-content-spacing': 'error',
        'vue/html-comment-indent': 'error',
        'vue/key-spacing': 'error',
        'vue/keyword-spacing': 'error',
        'vue/multi-word-component-names': 'off',
        'vue/next-tick-style': [
          'error',
          'promise',
        ],
        'vue/no-console': 'error',
        'vue/no-content-outside-block': 'error',
        'vue/no-define-model-default': 'error',
        'vue/no-duplicate-attr-inheritance': 'error',
        'vue/no-duplicate-class-names': 'error',
        'vue/no-empty-component-block': 'error',
        'vue/no-empty-pattern': 'error',
        'vue/no-import-compiler-macros': 'error',
        'vue/no-irregular-whitespace': 'error',
        'vue/no-loss-of-precision': 'error',
        'vue/no-multiple-objects-in-class': 'error',
        'vue/no-negated-condition': 'error',
        'vue/no-negated-v-if-condition': 'error',
        'vue/no-props-shadow': 'error',
        'vue/no-ref-object-reactivity-loss': 'error',
        'vue/no-reserved-component-names': [
          'error',
          {
            disallowVue3BuiltInComponents: true,
            disallowVueBuiltInComponents: true,
            htmlElementCaseSensitive: false,
          },
        ],
        'vue/no-root-v-if': 'error',
        'vue/no-setup-props-reactivity-loss': 'error',
        'vue/no-shadow-native-events': 'error',
        'vue/no-sparse-arrays': 'error',
        'vue/no-template-target-blank': 'error',
        'vue/no-this-in-before-route-enter': 'error',
        'vue/no-unsupported-features': [
          'error',
          {
            version: '^3.5.0',
          },
        ],
        'vue/no-unused-emit-declarations': 'error',
        'vue/no-unused-properties': 'error',
        'vue/no-unused-refs': 'error',
        'vue/no-use-v-else-with-v-for': 'error',
        'vue/no-useless-concat': 'error',
        'vue/no-useless-mustaches': 'error',
        'vue/no-useless-v-bind': 'error',
        'vue/no-v-text': 'error',
        'vue/object-curly-newline': 'error',
        'vue/object-curly-spacing': [ 'error', 'always' ],
        'vue/object-shorthand': [
          'error',
          'always',
          {
            avoidQuotes: true,
            ignoreConstructors: false,
          },
        ],
        'vue/padding-line-between-blocks': 'error',
        'vue/padding-line-between-tags': [
          'error',
          [
            {
              blankLine: 'always',
              next: '*',
              prev: '*',
            },
          ],
        ],
        'vue/prefer-define-options': 'error',
        'vue/prefer-prop-type-boolean-first': 'error',
        'vue/prefer-separate-static-class': 'error',
        'vue/prefer-single-event-payload': 'error',
        'vue/prefer-template': 'error',
        'vue/prefer-true-attribute-shorthand': 'error',
        'vue/prefer-use-template-ref': 'error',
        'vue/prefer-v-model': 'error',
        'vue/quote-props': [ 'error', 'consistent-as-needed' ],
        'vue/require-explicit-slots': 'off',
        'vue/require-macro-variable-name': 'error',
        'vue/require-typed-ref': 'error',
        'vue/slot-name-casing': [
          'error',
          'kebab-case',
        ],
        'vue/v-for-delimiter-style': [
          'error',
          'in',
        ],

        ...resolvedOptions.overrides,

      },
    },
  ]

  if (enableA11y) {
    const a11yPlugin = await importModule(import('eslint-plugin-vuejs-accessibility'))

    config.push(
      {
        name: 'favorodera/vue/a11y/setup',
        plugins: { 'vue-a11y': a11yPlugin },
      },

      {
        files,
        name: 'favorodera/vue/a11y/rules',
        rules: {
          ...extractRules(a11yPlugin.configs['flat/recommended'] as any),

          'vue-a11y/form-control-has-label': [
            'error',
            {
              controlComponents: [ ],
              labelComponents: [ ],
            },
          ],
          'vue-a11y/label-has-for': [
            'error',
            {
              allowChildren: true,
              components: [ ],
              controlComponents: [ ],
              required: {
                some: [
                  'nesting',
                  'id',
                ],
              },
            },
          ],
          'vue-a11y/no-aria-hidden-on-focusable': 'error',
          'vue-a11y/no-role-presentation-on-focusable': 'error',

          ...enableA11y.overrides,
        },
      },
    )
  }

  return config
}
