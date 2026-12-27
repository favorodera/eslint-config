import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'
import { defineConfig } from '../src/'
import { extractRules, importModule, resolveOptions } from '../src/utils'

describe('resolveOptions', () => {
  it('returns false when disabled', () => {
    expect(resolveOptions(false)).toBe(false)
  })

  it('returns empty options when enabled or omitted', () => {
    expect(resolveOptions(true)).toStrictEqual({})
    expect(resolveOptions()).toStrictEqual({})
  })

  it('returns the provided options', () => {
    expect(resolveOptions({ indent: 4 })).toStrictEqual({ indent: 4 })
  })
})

describe('extractRules', () => {
  it('merges rules from multiple config arrays with later rules taking precedence', () => {
    expect(extractRules(
      [ { rules: { quotes: 'warn', semi: 'error' } } ],
      [ { rules: { quotes: 'error' } } ],
    )).toStrictEqual({ quotes: 'error', semi: 'error' })
  })

  it('ignores config items without a rules object', () => {
    expect(extractRules([ { rules: { semi: 'error' } }, {} ])).toStrictEqual({ semi: 'error' })
  })
})

describe('importModule', () => {
  it('returns .default when present (ESM interop)', async () => {
    const fakeModule = { default: { rules: {} } }
    const result = await importModule(Promise.resolve(fakeModule))

    expect(result).toBe(fakeModule.default)
  })

  it('returns the module directly when no .default exists (CJS)', async () => {
    const fakeModule = { rules: {} }
    const result = await importModule(Promise.resolve(fakeModule))

    expect(result).toBe(fakeModule)
  })

  it('handles null/undefined without throwing', async () => {
    const result = await importModule(Promise.resolve())

    expect(result).toBeNullable()
  })
})

describe('defineConfig', () => {
  it('resolves to a non-empty array of configs', async () => {
    const resolved = await defineConfig()

    expect(Array.isArray(resolved)).toBe(true)
    expect(resolved.length).toBeGreaterThan(0)
  })

  it('always includes the ignores config first', async () => {
    const resolved = await defineConfig()

    expect(resolved[0].name).toBe('favorodera/ignores')
  })

  it('leaves opt-in groups out by default', async () => {
    const resolved = await defineConfig()

    const names = resolved.map((config) => config.name)

    const hasOptInGroup = names.some((name = '') => (/^favorodera\/(?:css|tailwind|vitest|vue)\//).test(name))

    expect(hasOptInGroup).toBe(false)
  })

  it.for([
    { code: '{ "name": "example" }', file: 'package.json', options: { jsonc: false } },
    { code: 'a { color: red; }', file: 'example.css', options: { css: false, tailwind: true } },
    { code: '```css\na { color: red; }\n```\n\n```vue\n<template>\n  <p>Hi</p>\n</template>\n```\n', file: 'example.md', options: {} },
  ])('lints $file when the group that owns its language is off', async ({ code, file, options }) => {
    const eslint = new ESLint({
      overrideConfig: await defineConfig(options) as ESLint.Options['overrideConfig'],
      overrideConfigFile: true,
    })

    const [ result ] = await eslint.lintText(code, { filePath: file })

    expect(result.fatalErrorCount).toBe(0)
  })

  it('includes every group when opt-in groups are enabled', async () => {
    const resolved = await defineConfig({
      css: true,
      tailwind: true,
      vitest: true,
      vue: true,
    })

    const names = resolved
      .map((config) => config.name)
      .filter(Boolean)

    const groups = [
      'code-in-markdown',
      'css',
      'imports',
      'ignores',
      'javascript',
      'jsdoc',
      'jsonc',
      'markdown',
      'node',
      'perfectionist',
      'pnpm',
      'stylistic',
      'tailwind',
      'typescript',
      'unicorn',
      'unused-imports',
      'vitest',
      'vue',
      'yaml',
    ]

    const hasAllGroups = groups.every((group) => names.some((name) => name?.startsWith(`favorodera/${group}`)))

    expect(hasAllGroups).toBe(true)
  })

  it('can disable groups', async () => {
    const resolved = await defineConfig({
      pnpm: false,
      unicorn: false,
      vitest: false,
      yaml: false,
    })

    const names = resolved
      .map((config) => config.name)
      .filter(Boolean)

    const disabledGroups = [ 'pnpm', 'unicorn', 'vitest', 'yaml' ]

    const hasMatchingGroup = names.some((name) => disabledGroups.some((group) => name?.startsWith(`favorodera/${group}/`)))

    expect(hasMatchingGroup).toBe(false)
  })

  it('can disable sub groups', async () => {
    const resolved = await defineConfig({
      pnpm: {
        packageJson: false,
        pnpmWorkspace: false,
      },
    })

    const names = resolved
      .map((config) => config.name)
      .filter(Boolean)

    const disabledSubGroups = new Set([
      'favorodera/pnpm/package-json/rules',
      'favorodera/pnpm/pnpm-workspace/rules',
    ])

    const hasSubGroup = names.some((name) => name !== undefined && disabledSubGroups.has(name))

    expect(hasSubGroup).toBe(false)
  })

  it('disabling a sub group does not affect the main group setup config', async () => {
    const resolved = await defineConfig({
      pnpm: {
        packageJson: false,
        pnpmWorkspace: false,
      },
    })

    const names = resolved.map((config) => config.name).filter(Boolean)

    const hasMainSetup = names.includes('favorodera/pnpm/setup')

    expect(hasMainSetup).toBe(true)
  })

  it('applies overrides to main groups and sub groups independently without affecting each other', async () => {
    const resolved = await defineConfig({
      jsonc: {
        overrides: {
          'jsonc/main-rule': 'error',
        },
        packageJson: {
          overrides: {
            'jsonc/package-json-rule': 'warn',
          },
        },
        tsConfig: {
          overrides: {
            'jsonc/tsconfig-rule': 'off',
          },
        },
      },
    })

    const mainRules = resolved.find((config) => config.name === 'favorodera/jsonc/rules')?.rules
    const pkgJsonRules = resolved.find((config) => config.name === 'favorodera/jsonc/package-json/rules')?.rules
    const tsconfigRules = resolved.find((config) => config.name === 'favorodera/jsonc/tsconfig/rules')?.rules

    expect(mainRules?.['jsonc/main-rule']).toBe('error')
    expect(pkgJsonRules?.['jsonc/package-json-rule']).toBe('warn')
    expect(tsconfigRules?.['jsonc/tsconfig-rule']).toBe('off')
  })

  it('defaults nested sub group configurations to true when only main group properties are altered', async () => {
    const resolved = await defineConfig({
      jsonc: {
        overrides: {
          'jsonc/some-rule': 'error',
        },
      },
    })

    const names = resolved.map((config) => config.name).filter(Boolean)

    expect(names).toContain('favorodera/jsonc/package-json/rules')
    expect(names).toContain('favorodera/jsonc/tsconfig/rules')
  })

  it('custom ignore patterns are merged', async () => {
    const resolved = await defineConfig({
      ignores: [ '**/my-custom-dir/**' ],
    })
    const ignoresConfig = resolved.find((config) => config.name === 'favorodera/ignores')

    expect(ignoresConfig?.ignores).toContain('**/my-custom-dir/**')
    expect(ignoresConfig?.ignores).toContain('**/node_modules/**')
  })

  it('ignores accepts a function to transform default patterns', async () => {
    const resolved = await defineConfig({
      ignores: (defaults) => [
        ...defaults,
        '**/generated/**',
      ],
    })
    const ignoresConfig = resolved.find((config) => config.name === 'favorodera/ignores')

    expect(ignoresConfig?.ignores).toContain('**/generated/**')
    expect(ignoresConfig?.ignores).toContain('**/node_modules/**')
  })
})
