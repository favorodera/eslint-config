import { mergeProcessors, processorPassThrough } from 'eslint-merge-processors'
import type { SharedOptions, TypedFlatConfigItem } from '../types'
import { mdGlob, mdInMdGlob } from '../globs'
import { importModule } from '../utils'

/** Options for Markdown linting and language settings. */
export type MarkdownOptions = SharedOptions & {
  /** Markdown language features, including GitHub Flavored Markdown. */
  settings?: MarkdownSettings
}

/** Options controlling Markdown language features. */
interface MarkdownSettings {
  /**
   * Enable GitHub Flavored Markdown (GFM) support.
   *
   * When true, applies additional linting rules specific to GFM extensions
   * like tables, task lists, and strikethrough.
   * @default true
   */
  gfm?: boolean
}

/**
 * Creates flat config items for Markdown linting.
 * @param options Markdown language settings and rule overrides.
 * @returns Flat config items for this configuration group.
 */
export async function markdown(options: MarkdownOptions): Promise<TypedFlatConfigItem[]> {
  const markdownPlugin = await importModule(import('@eslint/markdown'))

  return [
    {
      name: 'favorodera/markdown/setup',
      plugins: { markdown: markdownPlugin },
    },

    {
      files: [ mdGlob ],
      ignores: [ mdInMdGlob ],
      language: options.settings?.gfm === false ? 'markdown/commonmark' : 'markdown/gfm',
      languageOptions: {
        frontmatter: 'yaml',
        math: true,
      },
      name: 'favorodera/markdown/rules',
      processor: mergeProcessors([
        markdownPlugin.processors?.markdown,
        processorPassThrough,
      ]),
      rules: {
        ...markdownPlugin.configs.recommended[0].rules,

        'markdown/no-missing-atx-heading-space': 'off',
        'markdown/no-missing-label-refs': 'off',
        'markdown/no-missing-link-fragments': 'off',

        ...options.overrides,
      },
    },
  ]
}
