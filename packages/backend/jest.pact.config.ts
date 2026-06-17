import type { Config } from 'jest';

const config: Config = {
  displayName: 'pact-provider',
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests/pacts'],
  testMatch: ['**/*.pact.provider.test.ts'],
  testTimeout: 60000,
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: '../../reports/pact',
        filename: 'provider-pact.html',
        openReport: false,
      },
    ],
  ],
};

export default config;
