import { createConfigForNuxt } from '@nuxt/eslint-config/flat'

export default createConfigForNuxt({
  features: { tooling: true, stylistic: false },
}).append({
  ignores: ['dist', '.nuxt', 'playground/.nuxt', 'playground/.output', 'node_modules'],
}).append({
  rules: {
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-empty-object-type': 'off',
    '@typescript-eslint/ban-ts-comment': 'off',
    'vue/multi-word-component-names': 'off',
    'no-unexpected-multiline': 'off',
  },
})
