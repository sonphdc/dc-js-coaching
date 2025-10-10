const js = require('@eslint/js');

module.exports = [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: {
        console: 'readonly',
        process: 'readonly',
        Buffer: 'readonly',
        __dirname: 'readonly',
        __filename: 'readonly',
        global: 'readonly',
        module: 'readonly',
        require: 'readonly',
        exports: 'readonly',
      },
    },
    rules: {
      // Formatting - strict vừa phải
      indent: ['error', 2],
      quotes: ['error', 'single'],
      semi: ['error', 'always'],

      // Code quality - STRICT
      'no-unused-vars': 'error', // ERROR - không cho phép unused vars
      'no-console': 'warn', // Warning cho console.log
      'no-debugger': 'error', // ERROR - không cho phép debugger
      'no-alert': 'error', // ERROR - không cho phép alert

      // Best practices - moderate
      eqeqeq: ['error', 'always'], // Bắt buộc === thay vì ==
      curly: ['error', 'all'], // Bắt buộc {} cho if/else
      'no-var': 'error', // Không cho phép var
      'prefer-const': 'warn', // Khuyến khích const

      // Relaxed rules
      'no-trailing-spaces': 'off', // Prettier sẽ handle
      'comma-dangle': 'off', // Prettier sẽ handle
      'max-len': 'off', // Prettier sẽ handle
    },
  },
  // Cấu hình riêng cho thư mục array (coaching examples)
  {
    files: ['array/**/*.js'],
    rules: {
      'no-unused-vars': 'warn', // Cho phép unused vars trong examples
      'no-console': 'off', // Cho phép console.log trong examples
    },
  },
];
