import type { SharedOptions, Toggle, TypedFlatConfigItem } from '../types'
import { json5Glob, jsoncGlob, jsonGlob, packageJsonGlob, tsConfigGlob } from '../globs'
import { extractRules, importModule, resolveOptions } from '../utils'

/** Options for JSON-family and related configuration-file linting. */
export type JSONCOptions = SharedOptions & {
  /**
   * Enables extra rules for package.json files.
   * @default true
   */
  packageJson?: Toggle

  /**
   * Enables extra rules for tsconfig files.
   * @default true
   */
  tsConfig?: Toggle
}

/**
 * Creates flat config items for JSON, JSON5, JSONC, and supported configuration files.
 * @param options JSON-related settings and rule overrides.
 * @returns Flat config items for this configuration group.
 */
export async function jsonc(options: JSONCOptions): Promise<TypedFlatConfigItem[]> {
  const packageJsonOptions = resolveOptions(options.packageJson)
  const tsConfigOptions = resolveOptions(options.tsConfig)

  const jsoncPlugin = await importModule(import('eslint-plugin-jsonc'))

  const items: TypedFlatConfigItem[] = [
    {
      name: 'favorodera/jsonc/setup',
      plugins: { jsonc: jsoncPlugin },
    },

    {
      files: [ json5Glob, jsoncGlob, jsonGlob ],
      language: 'jsonc/x',
      name: 'favorodera/jsonc/rules',
      rules: {
        ...extractRules(jsoncPlugin.configs['flat/recommended-with-json']),

        'jsonc/array-bracket-newline': 'error',
        'jsonc/array-bracket-spacing': 'error',
        'jsonc/array-element-newline': 'error',
        'jsonc/comma-style': 'error',
        'jsonc/indent': [
          'error',
          2,
        ],
        'jsonc/key-spacing': 'error',
        'jsonc/no-comments': 'off',
        'jsonc/no-octal-escape': 'error',
        'jsonc/object-curly-newline': [
          'error',
          { consistent: true, multiline: true },
        ],
        'jsonc/object-curly-spacing': [
          'error',
          'always',
        ],
        'jsonc/object-property-newline': 'error',

        ...options.overrides,
      },
    },
  ]

  if (packageJsonOptions) {
    items.push({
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

        ...packageJsonOptions.overrides,
      },
    })
  }

  if (tsConfigOptions) {
    items.push({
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

        ...tsConfigOptions.overrides,
      },
    })
  }

  return items
}
