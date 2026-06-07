module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    jest: true,
    webextensions: true
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended'
  ],
  parserOptions: {
    ecmaFeatures: {
      jsx: true
    },
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: [
    'react',
    'react-hooks'
  ],
  rules: {
    'no-console': 'warn',
    'no-unused-vars': ['error', { 
      'argsIgnorePattern': '^_',
      'varsIgnorePattern': '^_'
    }],
    'prefer-const': 'error',
    'no-var': 'error',
    'no-undef': 'error'
  },
  ignorePatterns: [
    'build/',
    'node_modules/',
    'src/assets/vendor/**',
    '*.min.js',
    'coverage/'
  ],
  globals: {
    chrome: 'readonly',
    global: 'writable'
  },
  settings: {
    react: {
      version: 'detect'
    }
  }
};