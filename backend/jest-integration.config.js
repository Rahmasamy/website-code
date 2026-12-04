/** Integration tests: real Postgres (test database from .env.test) and Redis. Run serially. */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src/test/integration'],
  testMatch: ['**/?(*.)+(integration).ts'],
  moduleNameMapper: {
    '^uuid$': '<rootDir>/node_modules/uuid/dist/index.js',
    '^(\\.\\.?/.*)\\.js$': '$1',
  },
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {tsconfig: 'tsconfig.test.json'}],
  },
  globalSetup: '<rootDir>/src/test/integration/global-setup.ts',
  setupFiles: ['<rootDir>/src/test/setup-test.env.ts'],
  forceExit: true,
  maxWorkers: 1,
};
