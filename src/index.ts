import { FlatConfigComposer } from 'eslint-flat-config-utils'
import type { ConfigNames } from './typegen'
import type { TypedFlatConfigItem } from './types'
import { type ConfigOptions, configs, optInConfigs } from './configs'
import { ignores } from './configs/ignores'
import { resolveOptions } from './utils'

export type { ConfigOptions } from './configs'

/**
 * Creates the ESLint flat configuration for a project.
 *
 * General-purpose groups are on by default; `css`, `tailwind`, `vitest`, and `vue` are
 * opt-in. The returned composer can be exported directly or extended with additional
 * flat config items and overrides.
 * @param options Options for enabling, disabling, or customizing configuration groups.
 * @returns A composer containing the configured ESLint flat config.
 * @example
 * ```ts
 * import { defineConfig } from '@favorodera/eslint-config'
 *
 * export default defineConfig({
 *   vue: true,
 *   typescript: {
 *     overrides: { 'typescript/no-explicit-any': 'off' },
 *   },
 * })
 * ```
 */
export function defineConfig(options: ConfigOptions = {}) {
  const enabledConfigs = Object.entries(configs).map(([ name, createItems ]) => {
    const toggle = (options as Record<string, boolean | object | undefined>)[name]
    const groupOptions = resolveOptions(toggle ?? !optInConfigs.has(name))

    return groupOptions ? createItems(groupOptions) : []
  })

  return new FlatConfigComposer<TypedFlatConfigItem, ConfigNames>()
    // Ignores come first so they apply globally before the other groups.
    .append(ignores(options.ignores), ...enabledConfigs)
    .renamePlugins({
      '@stylistic': 'stylistic',
      '@typescript-eslint': 'typescript',
      'better-tailwindcss': 'tailwind',
      'import-lite': 'imports',
      'n': 'node',
      'vuejs-accessibility': 'vue-a11y',
      'yml': 'yaml',
    })
}
