/* eslint-disable @typescript-eslint/no-require-imports */
const baseConfig = require('./configs/eslint.config.cjs');

module.exports = [
  {
    ignores: ['eslint.config.cjs', 'configs/**/*.cjs'],
  },
  ...baseConfig,
];
