import type { Awaitable } from 'eslint-flat-config-utils'
import type { Rules, Toggle } from './types'

/**
 * Extracts and merges rules from multiple arrays of flat config items.
 *
 * Later configurations take precedence when the same rule appears more than once.
 * @param configArrays Flat config arrays whose `rules` objects should be merged.
 * @returns A new rule map containing the merged rules.
 */
export function extractRules(...configArrays: { rules?: object }[][]): Rules {
  return Object.assign(
    {},
    // Flatten the array of config arrays, then map over each config to extract its 'rules' object (or an empty object if undefined).
    ...configArrays
      .flat()
      .map((config) => config?.rules ?? {}),
  )
}

/**
 * Resolves a module (or a promise of one) and returns its default export
 * if present, otherwise returns the module itself.
 *
 * Handles both ESM modules (which wrap exports under `.default`) and
 * CJS / plain-object modules uniformly.
 * @template TModule - The type of the resolved module.
 * @param module A module value or promise-like value to normalize.
 * @returns The module's default export when present; otherwise, the resolved module.
 */
export async function importModule<TModule>(module: Awaitable<TModule>): Promise<TModule extends { default: infer TModuleDefault } ? TModuleDefault : TModule> {
  const resolvedModule = await module

  // If the resolved module is an object and has a 'default' property, extract it (handles ESM default exports)
  if (resolvedModule !== null && resolvedModule !== undefined && typeof resolvedModule === 'object' && 'default' in resolvedModule) {
    return (resolvedModule as any).default
  }

  // Otherwise, return the module directly (handles CJS and plain objects)
  return resolvedModule as any
}

/**
 * Resolves a toggle to the options of an enabled group.
 * @template TOptions - The shape of the configuration group's options.
 * @param toggle Whether the group is enabled, or its options. Omitted means enabled.
 * @returns `false` when disabled; otherwise, the group's options.
 */
export function resolveOptions<TOptions extends object>(toggle: Toggle<TOptions> = true): false | TOptions {
  return toggle === true ? {} as TOptions : toggle
}
