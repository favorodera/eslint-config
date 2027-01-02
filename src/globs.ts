/** Glob pattern for matching JavaScript files */
export const jsGlob = '**/*.{js,cjs,mjs}'

/** Glob pattern for matching TypeScript files */
export const tsGlob = '**/*.{ts,cts,mts}'

/** Glob pattern for matching Vue single-file components */
export const vueGlob = '**/*.vue'

/** Glob pattern for matching CSS files */
export const cssGlob = '**/*.css'

/** Glob pattern for matching Markdown files */
export const mdGlob = '**/*.md'

/** Glob pattern for matching virtual files extracted from Markdown */
export const mdInMdGlob = '**/*.md/*.md'

/** Glob pattern for matching code blocks embedded in Markdown files */
export const codeInMdGlob = '**/*.md/**/*.{js,cjs,mjs,ts,cts,mts,vue,css}'

/** Glob pattern for matching CSS code blocks embedded in Markdown files */
export const cssInMdGlob = '**/*.md/**/*.css'

/** Glob pattern for matching Vue code blocks embedded in Markdown files */
export const vueInMdGlob = '**/*.md/**/*.vue'

/** Glob pattern for matching scripts files */
export const scriptsGlob = '**/*.{js,cjs,mjs,ts,cts,mts}'

/** Glob patterns for matching every file that contains JavaScript or TypeScript code */
export const codeGlobs = [ scriptsGlob, vueGlob ]

/** Glob pattern for matching test files */
export const testGlob = '**/*.{test,spec,bench,benchmark}.{js,cjs,mjs,ts,cts,mts}'

/** Glob pattern for matching JSON files */
export const jsonGlob = '**/*.json'

/** Glob pattern for matching JSON5 files */
export const json5Glob = '**/*.json5'

/** Glob pattern for matching JSON with Comments files */
export const jsoncGlob = '**/*.jsonc'

/**
 * Glob patterns matching standard and named TypeScript configuration files.
 * Both `tsconfig.json` and files such as `tsconfig.build.json` are included.
 */
export const tsConfigGlob = [
  '**/tsconfig.*.json',
  '**/tsconfig.json',
]

/** Glob pattern for matching YAML files */
export const yamlGlob = '**/*.{yml,yaml}'

/** Glob pattern for matching pnpm-workspace.yaml file */
export const pnpmWorkspaceGlob = 'pnpm-workspace.yaml'

/** Glob pattern for matching package.json files */
export const packageJsonGlob = '**/package.json'

/**
 * Common glob patterns for files and directories that should be ignored by ESLint.
 * Includes node_modules, build outputs, lock files, temporary files, and tool-specific caches.
 */
export const ignoresGlob = [
  // Dependencies & Package Managers
  '**/node_modules/**',
  '**/package-lock.json',
  '**/pnpm-lock.yaml',

  // Build Outputs & Distribution
  '**/*.min.*',
  '**/.output',
  '**/cache',
  '**/dist/**',
  '**/output',

  // Testing & Coverage
  '**/__snapshots__',
  '**/coverage',

  // Framework Caches & Build Tools (Vite, Nuxt, Vercel, Turbo)
  '**/.nuxt',
  '**/.turbo',
  '**/.vercel',
  '**/.vite-inspect',
  '**/.vitepress/cache',
  '**/.wrangler',

  // IDEs, Editors & System Files
  '**/.data',
  '**/.history',
  '**/.idea',

  // Temporary Files & Directories
  '**/.temp',
  '**/.tmp',
  '**/temp',
  '**/tmp',

  // Tool-Generated & Auto-Generated Files
  '**/auto-import?(s).d.ts',
  '**/components.d.ts',
  '**/vite.config.*.timestamp-*',

  // Repository Documentation
  '**/CHANGELOG*.md',
  '**/LICENSE*',

  // AI & Assistant Workspace Metadata
  '**/.*/skills',
  '**/.agents',
  '**/.claude',
  '**/.context',
]
