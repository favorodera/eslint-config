import type { SharedOptions, Toggle, TypedFlatConfigItem } from '../types'
import { pnpmWorkspaceGlob, yamlGlob } from '../globs'
import { extractRules, importModule, resolveOptions } from '../utils'

/** Options for YAML linting and pnpm workspace key ordering. */
export type YAMLOptions = SharedOptions & {
  /**
   * Enables custom key ordering for pnpm-workspace.yaml.
   * @default true
   */
  pnpmWorkspace?: Toggle
}

/**
 * Creates flat config items for YAML files.
 *
 * The configuration applies recommended YAML rules and optionally enforces the
 * project's canonical key order in `pnpm-workspace.yaml`.
 * @param options Rule overrides and YAML-specific options.
 * @returns Flat config items for YAML linting.
 */
export async function yaml(options: YAMLOptions): Promise<TypedFlatConfigItem[]> {
  const pnpmWorkspaceOptions = resolveOptions(options.pnpmWorkspace)

  const yamlPlugin = await importModule(import('eslint-plugin-yml'))

  const items: TypedFlatConfigItem[] = [
    {
      name: 'favorodera/yaml/setup',
      plugins: { yaml: yamlPlugin },
    },

    {
      files: [ yamlGlob ],
      language: 'yaml/yaml',
      name: 'favorodera/yaml/rules',
      rules: {
        ...extractRules(yamlPlugin.configs['flat/recommended']),

        'yaml/quotes': [
          'error',
          { avoidEscape: true, prefer: 'single' },
        ],
        'yaml/require-string-key': 'error',

        ...options.overrides,
      },
    },
  ]

  if (pnpmWorkspaceOptions) {
    items.push({
      files: [ pnpmWorkspaceGlob ],
      name: 'favorodera/yaml/pnpm-workspace/rules',
      rules: {
        'yaml/sort-keys': [
          'error',
          {
            order: [
              // Settings
              'cacheDir',
              'catalogMode',
              'cleanupUnusedCatalogs',
              'dedupeDirectDeps',
              'deployAllFiles',
              'enablePrePostScripts',
              'engineStrict',
              'extendNodePath',
              'hoist',
              'hoistPattern',
              'hoistWorkspacePackages',
              'ignoreCompatibilityDb',
              'ignoreDepScripts',
              'ignoreScripts',
              'ignoreWorkspaceRootCheck',
              'managePackageManagerVersions',
              'minimumReleaseAge',
              'minimumReleaseAgeExclude',
              'modulesDir',
              'nodeLinker',
              'nodeVersion',
              'optimisticRepeatInstall',
              'packageManagerStrict',
              'packageManagerStrictVersion',
              'preferSymlinkedExecutables',
              'preferWorkspacePackages',
              'publicHoistPattern',
              'registrySupportsTimeField',
              'requiredScripts',
              'resolutionMode',
              'savePrefix',
              'scriptShell',
              'shamefullyHoist',
              'shellEmulator',
              'stateDir',
              'supportedArchitectures',
              'symlink',
              'tag',
              'trustPolicy',
              'trustPolicyExclude',
              'updateNotifier',

              // Packages and dependencies
              'packages',
              'overrides',
              'patchedDependencies',
              'catalog',
              'catalogs',

              // Other
              'allowedDeprecatedVersions',
              'allowNonAppliedPatches',
              'configDependencies',
              'ignoredBuiltDependencies',
              'ignoredOptionalDependencies',
              'neverBuiltDependencies',
              'onlyBuiltDependencies',
              'onlyBuiltDependenciesFile',
              'packageExtensions',
              'peerDependencyRules',
            ],
            pathPattern: '^$',
          },
          {
            order: { type: 'asc' },
            pathPattern: '.*',
          },
        ],

        ...pnpmWorkspaceOptions.overrides,
      },
    })
  }

  return items
}
