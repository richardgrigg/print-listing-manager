import type { Config } from 'jest';

const config: Config = {
  displayName: 'frontend-unit',
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/tests/unit'],
  testMatch: ['**/*.unit.test.tsx', '**/*.unit.test.ts'],
  setupFilesAfterFramework: ['@testing-library/jest-dom'],
  moduleNameMapper: {
    '\\.(css|less|scss)$': '<rootDir>/tests/__mocks__/styleMock.ts',
  },
  coverageDirectory: '../../reports/coverage/frontend',
  coverageThreshold: {
    global: { lines: 80, branches: 80 },
  },
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: '../../reports/unit',
        filename: 'frontend-unit.html',
        openReport: false,
      },
    ],
  ],
};

export default config;
