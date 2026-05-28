const quoteFiles = (filenames) => filenames.map((f) => `'${f.replaceAll("'", "'\\''")}'`).join(' ')

const lintAndFormat = (filenames) => {
  const files = quoteFiles(filenames)
  return [`bunx eslint ${files}`, `bunx prettier --check ${files}`]
}

export default {
  '**/*.{ts,vue}': (filenames) => ['bunx nuxt typecheck', ...lintAndFormat(filenames)],

  '**/*.{js,mjs,cjs}': lintAndFormat,

  '**/*.{css,scss,json,md,mdx,yml,yaml}': (filenames) => {
    const files = quoteFiles(filenames)
    return `bunx prettier --check ${files}`
  },
}
