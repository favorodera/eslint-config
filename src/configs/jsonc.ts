import { defu } from 'defu'
import type { BooleanSharedOptions, PromisedTypedConfigFlatItemArray, SharedOptions, TypedFlatConfigItem } from '../types'
import { json5Glob, jsoncGlob, jsonGlob, packageJsonGlob, tsConfigGlob } from '../globs'
import { importModule, resolveOptions } from '../utils'

/** Options for JSON-family and related configuration-file linting. */
export type JSONCOptions = SharedOptions & {
  /**
   * Enables extra rules for package.json files.
   * @default true
   */
  packageJson?: BooleanSharedOptions

  /**
   * Enables extra rules for tsconfig files.
   * @default true
   */
  tsConfig?: BooleanSharedOptions
}

/** Default options for JSON-family linting. */
const jsoncDefaults = {
  overrides: undefined,
  packageJson: true,
  tsConfig: true,
} satisfies JSONCOptions

/**
 * Creates flat config items for JSON, JSON5, JSONC, and supported configuration files.
 * @param options JSON-related settings and rule overrides.
 * @returns Flat config items for this configuration group.
 */
export async function jsonc(options: JSONCOptions): PromisedTypedConfigFlatItemArray {
  const resolvedOptions = defu(options, jsoncDefaults)
  const enablePackageJson = resolveOptions(resolvedOptions.packageJson, {})
  const enableTsConfig = resolveOptions(resolvedOptions.tsConfig, {})

  const jsoncPlugin = await importModule(import('eslint-plugin-jsonc'))

  const files = [
    json5Glob,
    jsoncGlob,
    jsonGlob,
  ]

  const config: TypedFlatConfigItem[] = [
    {
      name: 'favorodera/jsonc/setup',
      plugins: { jsonc: jsoncPlugin },
    },

    {
      files,
      language: 'jsonc/x',
      name: 'favorodera/jsonc/rules',
      rules: {
        'jsonc/array-bracket-newline': [
          'error',
          {
            // eslint-disable-next-line unicorn/no-null
            minItems: null,
            multiline: true,
          },
        ],
        'jsonc/array-bracket-spacing': [
          'error',
          'never',
        ],
        'jsonc/array-element-newline': [
          'error',
          'always',
        ],
        'jsonc/comma-dangle': [
          'error',
          'never',
        ],
        'jsonc/comma-style': [
          'error',
          'last',
        ],
        'jsonc/indent': [
          'error',
          2,
        ],
        'jsonc/key-spacing': [
          'error',
          { afterColon: true, beforeColon: false },
        ],
        'jsonc/no-bigint-literals': 'error',
        'jsonc/no-binary-expression': 'error',
        'jsonc/no-binary-numeric-literals': 'error',
        'jsonc/no-dupe-keys': 'error',
        'jsonc/no-escape-sequence-in-identifier': 'error',
        'jsonc/no-floating-decimal': 'error',
        'jsonc/no-hexadecimal-numeric-literals': 'error',
        'jsonc/no-infinity': 'error',
        'jsonc/no-irregular-whitespace': 'error',
        'jsonc/no-multi-str': 'error',
        'jsonc/no-nan': 'error',
        'jsonc/no-number-props': 'error',
        'jsonc/no-numeric-separators': 'error',
        'jsonc/no-octal': 'error',
        'jsonc/no-octal-escape': 'error',
        'jsonc/no-octal-numeric-literals': 'error',
        'jsonc/no-parenthesized': 'error',
        'jsonc/no-plus-sign': 'error',
        'jsonc/no-regexp-literals': 'error',
        'jsonc/no-sparse-arrays': 'error',
        'jsonc/no-template-literals': 'error',
        'jsonc/no-undefined-value': 'error',
        'jsonc/no-unicode-codepoint-escapes': 'error',
        'jsonc/no-useless-escape': 'error',
        'jsonc/object-curly-newline': [
          'error',
          { consistent: true, multiline: true },
        ],
        'jsonc/object-curly-spacing': [
          'error',
          'always',
        ],
        'jsonc/object-property-newline': [
          'error',
          { allowAllPropertiesOnSameLine: false },
        ],
        'jsonc/quote-props': 'error',
        'jsonc/quotes': 'error',
        'jsonc/space-unary-ops': 'error',
        'jsonc/valid-json-number': 'error',
        'jsonc/vue-custom-block/no-parsing-error': 'error',

        ...options.overrides,
      },
    },
  ]

  if (enablePackageJson) {
    config.push({
      files: [ packageJsonGlob ],
      name: 'favorodera/jsonc/package-json/rules',
      rules: {
        'jsonc/sort-array-values': [
          'error',
          {
            order: { type: 'asc' },
            pathPattern: '^files$',
          },
        ],
        'jsonc/sort-keys': [
          'error',
          {
            order: [
              'publisher',
              'name',
              'displayName',
              'type',
              'version',
              'private',
              'packageManager',
              'description',
              'author',
              'contributors',
              'license',
              'funding',
              'homepage',
              'repository',
              'bugs',
              'keywords',
              'categories',
              'sideEffects',
              'imports',
              'exports',
              'main',
              'module',
              'unpkg',
              'jsdelivr',
              'types',
              'typesVersions',
              'bin',
              'icon',
              'files',
              'engines',
              'activationEvents',
              'contributes',
              'scripts',
              'peerDependencies',
              'peerDependenciesMeta',
              'dependencies',
              'optionalDependencies',
              'devDependencies',
              'pnpm',
              'overrides',
              'resolutions',
              'husky',
              'simple-git-hooks',
              'lint-staged',
              'eslintConfig',
            ],
            pathPattern: '^$',
          },
          {
            order: { type: 'asc' },
            pathPattern: '^(?:dev|peer|optional|bundled)?[Dd]ependencies(Meta)?$',
          },
          {
            order: { type: 'asc' },
            pathPattern: '^(?:resolutions|overrides|pnpm.overrides)$',
          },
          {
            order: { type: 'asc' },
            pathPattern: String.raw`^workspaces\.catalog$`,
          },
          {
            order: { type: 'asc' },
            pathPattern: String.raw`^workspaces\.catalogs\.[^.]+$`,
          },
          {
            order: [
              'types',
              'import',
              'require',
              'default',
            ],
            pathPattern: '^exports.*$',
          },
          {
            order: [
              // client hooks only
              'pre-commit',
              'prepare-commit-msg',
              'commit-msg',
              'post-commit',
              'pre-rebase',
              'post-rewrite',
              'post-checkout',
              'post-merge',
              'pre-push',
              'pre-auto-gc',
            ],
            pathPattern: '^(?:gitHooks|husky|simple-git-hooks)$',
          },
        ],

        ...enablePackageJson.overrides,
      },
    })
  }

  if (enableTsConfig) {
    config.push({
      files: tsConfigGlob,
      name: 'favorodera/jsonc/tsconfig/rules',
      rules: {
        'jsonc/sort-keys': [
          'error',
          {
            order: [
              'extends',
              'compilerOptions',
              'references',
              'files',
              'include',
              'exclude',
            ],
            pathPattern: '^$',
          },
          {
            order: [
              // Projects
              'incremental',
              'composite',
              'tsBuildInfoFile',
              'disableSourceOfProjectReferenceRedirect',
              'disableSolutionSearching',
              'disableReferencedProjectLoad',

              // Language and Environment
              'target',
              'jsx',
              'jsxFactory',
              'jsxFragmentFactory',
              'jsxImportSource',
              'lib',
              'moduleDetection',
              'noLib',
              'reactNamespace',
              'useDefineForClassFields',
              'emitDecoratorMetadata',
              'experimentalDecorators',
              'libReplacement',

              // Modules
              'baseUrl',
              'rootDir',
              'rootDirs',
              'customConditions',
              'module',
              'moduleResolution',
              'moduleSuffixes',
              'noResolve',
              'paths',
              'resolveJsonModule',
              'resolvePackageJsonExports',
              'resolvePackageJsonImports',
              'typeRoots',
              'types',
              'allowArbitraryExtensions',
              'allowImportingTsExtensions',
              'allowUmdGlobalAccess',

              // JavaScript Support
              'allowJs',
              'checkJs',
              'maxNodeModuleJsDepth',

              // Type Checking
              'strict',
              'strictBindCallApply',
              'strictFunctionTypes',
              'strictNullChecks',
              'strictPropertyInitialization',
              'allowUnreachableCode',
              'allowUnusedLabels',
              'alwaysStrict',
              'exactOptionalPropertyTypes',
              'noFallthroughCasesInSwitch',
              'noImplicitAny',
              'noImplicitOverride',
              'noImplicitReturns',
              'noImplicitThis',
              'noPropertyAccessFromIndexSignature',
              'noUncheckedIndexedAccess',
              'noUnusedLocals',
              'noUnusedParameters',
              'useUnknownInCatchVariables',

              // Emit
              'declaration',
              'declarationDir',
              'declarationMap',
              'downlevelIteration',
              'emitBOM',
              'emitDeclarationOnly',
              'importHelpers',
              'importsNotUsedAsValues',
              'inlineSourceMap',
              'inlineSources',
              'mapRoot',
              'newLine',
              'noEmit',
              'noEmitHelpers',
              'noEmitOnError',
              'outDir',
              'outFile',
              'preserveConstEnums',
              'preserveValueImports',
              'removeComments',
              'sourceMap',
              'sourceRoot',
              'stripInternal',

              // Interop Constraints
              'allowSyntheticDefaultImports',
              'esModuleInterop',
              'forceConsistentCasingInFileNames',
              'isolatedDeclarations',
              'isolatedModules',
              'preserveSymlinks',
              'verbatimModuleSyntax',
              'erasableSyntaxOnly',

              // Completeness
              'skipDefaultLibCheck',
              'skipLibCheck',
            ],
            pathPattern: '^compilerOptions$',
          },
        ],

        ...enableTsConfig.overrides,
      },
    })
  }

  return config
}
