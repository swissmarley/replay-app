// Two Jest projects:
// - "app": everything else, under the React Native preset (jest-expo).
// - "webview-scripts": the scripts injected into WebViews (`*.dom.test.ts`),
//   run as real script source under plain jsdom. They don't need React
//   Native, and its preset's setup redefines `window`, which jsdom 26
//   (Jest 30) no longer allows.
const jestExpo = require('jest-expo/jest-preset');

module.exports = {
  projects: [
    {
      displayName: 'app',
      preset: 'jest-expo',
      testPathIgnorePatterns: ['/node_modules/', '\\.dom\\.test\\.ts$'],
    },
    {
      displayName: 'webview-scripts',
      testEnvironment: require.resolve('jest-environment-jsdom', { paths: [require.resolve('jest-expo')] }),
      testMatch: ['<rootDir>/src/**/*.dom.test.ts'],
      transform: { '\\.[jt]sx?$': jestExpo.transform['\\.[jt]sx?$'] },
      moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
    },
  ],
};
