import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  plugins: {
    'simple-import-sort': (await import('eslint-plugin-simple-import-sort')).default,
    prettier: (await import('eslint-plugin-prettier')).default,
  },
  rules: {
    'prettier/prettier': 'warn',
    'no-unused-vars': 'warn',
    'vue/multi-word-component-names': 'off',
    'simple-import-sort/imports': [
      'error',
      {
        groups: [
          ['^vue$', '^#app', '^#imports'],
          ['^@?\\w'],
          ['^(@shared|@widgets|@features|@entities)(/.*|$)'],
          ['^\\.'],
          ['^.+\\.?(css)$'],
        ],
      },
    ],
  },
})
