import js from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import globals from 'globals'

export default [
  {
    ignores: ['dist/**', 'node_modules/**', '.venv-fonts/**'],
  },
  js.configs.recommended,
  eslintConfigPrettier,
  {
    files: [
      'src/**/*.js',
      'scripts/**/*.mjs',
      'eleventy.config.js',
      'eslint.config.js',
      'stylelint.config.js',
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    files: ['src/js/demo-glyphs.js'],
    rules: {
      // Cmap dumps include NBSP / soft hyphen / ZWSP as real glyph characters.
      'no-irregular-whitespace': 'off',
    },
  },
]
