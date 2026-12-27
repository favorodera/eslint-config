import type { Toggle, TypedFlatConfigItem } from '../types'
import { packageJsonGlob, pnpmWorkspaceGlob } from '../globs'
import { importModule, resolveOptions } from '../utils'

/** Options for pnpm package and workspace linting. */
export type PNPMOptions = {
  /**
   * Enables pnpm rules for package.json files.
   * @default true
   */
  packageJson?: Toggle

  /**
   * Enables pnpm rules for pnpm-workspace.yaml.
   * @default true
   */
  pnpmWorkspace?: Toggle
}

/**
 * Creates flat config items for pnpm package and workspace rules.
 * @param options Options for package.json and pnpm-workspace.yaml rules.
 * @returns Flat config items for this configuration group.
 */
export async function pnpm(options: PNPMOptions): Promise<TypedFlatConfigItem[]> {
  const packageJsonOptions = resolveOptions(options.packageJson)
  const pnpmWorkspaceOptions = resolveOptions(options.pnpmWorkspace)

  const pnpmPlugin = await importModule(import('eslint-plugin-pnpm'))

  const items: TypedFlatConfigItem[] = [
    {
      name: 'favorodera/pnpm/setup',
      plugins: { pnpm: pnpmPlugin },
    },
  ]

  if (packageJsonOptions) {
    const jsoncPlugin = await importModule(import('eslint-plugin-jsonc'))

    items.push({
      files: [ packageJsonGlob ],
      language: 'jsonc/x',
      name: 'favorodera/pnpm/package-json/rules',
      // Provides the `jsonc/x` language when the `jsonc` group is off.
      plugins: { jsonc: jsoncPlugin },
      rules: {
        'pnpm/json-enforce-catalog': [
          'error',
          {
            autofix: false,
            fields: [
              'dependencies',
              'devDependencies',
            ],
            ignores: [ '@types/vscode' ],
          },
        ],
        'pnpm/json-prefer-workspace-settings': [
          'error',
          { autofix: true },
        ],
        'pnpm/json-valid-catalog': [
          'error',
          { autofix: false },
        ],

        ...packageJsonOptions.overrides,
      },
    })
  }

  if (pnpmWorkspaceOptions) {
    const yamlParser = await importModule(import('yaml-eslint-parser'))

    items.push({
      files: [ pnpmWorkspaceGlob ],
      languageOptions: {
        parser: yamlParser,
      },
      name: 'favorodera/pnpm/pnpm-workspace/rules',
      rules: {
        'pnpm/yaml-enforce-settings': [
          'error',
          {
            settings: {
              shellEmulator: true,
              trustPolicy: 'no-downgrade',
            },
          },
        ],
        'pnpm/yaml-no-duplicate-catalog-item': [
          'error',
          { checkDuplicates: 'exact-version' },
        ],
        'pnpm/yaml-no-unused-catalog-item': 'error',
        'pnpm/yaml-valid-packages': 'error',

        ...pnpmWorkspaceOptions.overrides,
      },
    })
  }

  return items
}
