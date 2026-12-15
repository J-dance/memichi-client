const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const reactNative = require('eslint-plugin-react-native');

// Pinned to ESLint 9: eslint-plugin-react-native's peer range stops at ^9.
// Revisit ESLint 10 once that plugin supports it.

module.exports = defineConfig([
  globalIgnores(['dist/*', '.expo/*', 'web-build/*', 'expo-env.d.ts']),
  expoConfig,
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: { 'react-native': reactNative },
    rules: {
      'react-native/no-color-literals': 'error',
    },
  },
  {
    // The one place colour literals are allowed.
    files: ['src/theme.ts'],
    rules: {
      'react-native/no-color-literals': 'off',
    },
  },
]);
