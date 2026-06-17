import type { Config } from 'jest';

const config: Config = {
  displayName: 'unit',
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests/unit'],
  testMatch: ['**/*.unit.test.ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/index.ts',
    '!src/db/client.ts',
  ],
  coverageDirectory: '../../reports/coverage/backend',
  coverageThreshold: {
    global: {
      lines: 80,
      branches: 80,
    },
  },
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: '../../reports/unit',
        filename: 'backend-unit.html',
        openReport: false,
      },
    ],
  ],
};

export default config;
