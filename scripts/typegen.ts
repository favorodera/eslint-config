/**
 * Generates type declarations for the ESLint rules and config names exposed by this package.
 *
 * Run through `pnpm typegen` before type-checking or building the package.
 */
import { flatConfigsToRulesDTS } from 'eslint-typegen/core'
import { builtinRules } from 'eslint/use-at-your-own-risk'
import { writeFile } from 'node:fs/promises'
import { defineConfig } from '../src'
import { configs as configGroups } from '../src/configs'

/** Every group turned on, so opt-in groups get types too. */
const allGroups = Object.fromEntries(Object.keys(configGroups).map((name) => [ name, true ]))

/** The fully resolved config, augmented with ESLint built-in rules. */
const configs = await defineConfig(allGroups)
  .prepend({
    plugins: {
      '': { rules: Object.fromEntries(builtinRules.entries()) },
    },
  })

/** Names of config items used to generate the `ConfigNames` union. */
const configNames = configs
  .map((config) => config.name)
  .filter(Boolean)

/** Generated declaration text for available rules. */
let declarations = await flatConfigsToRulesDTS(configs, {
  includeAugmentation: false,
})

declarations += `
/** Names of all configuration items, including those of opt-in groups. */
export type ConfigNames = ${configNames.map((entry) => `'${entry}'`).join(' | ')
}
`

await writeFile('src/typegen.d.ts', declarations, 'utf8')
