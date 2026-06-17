import type { Config } from 'jest';

const config: Config = {
  displayName: 'integration',
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests/integration'],
  testMatch: ['**/*.integration.test.ts'],
  globalSetup: '<rootDir>/tests/integration/setup.ts',
  globalTeardown: '<rootDir>/tests/integration/teardown.ts',
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: '../../reports/integration',
        filename: 'backend-integration.html',
        openReport: false,
      },
    ],
  ],
  testTimeout: 30000,
};

export default config;
