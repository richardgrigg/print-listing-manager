import type { Config } from 'jest';

const config: Config = {
  displayName: 'pact-consumer',
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests/pacts'],
  testMatch: ['**/*.pact.consumer.test.ts'],
  testTimeout: 30000,
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: '../../reports/pact',
        filename: 'consumer-pact.html',
        openReport: false,
      },
    ],
  ],
};

export default config;
