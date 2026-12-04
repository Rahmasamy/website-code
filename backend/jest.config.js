/** Unit tests: fast, no database or network. */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src/test/unit'],
  testMatch: ['**/?(*.)+(spec|test).ts'],
  moduleNameMapper: {
    '^uuid$': '<rootDir>/node_modules/uuid/dist/index.js',
    // Source files may import with a .js suffix; resolve those to the .ts sources.
    '^(\\.\\.?/.*)\\.js$': '$1',
  },
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {tsconfig: 'tsconfig.test.json'}],
  },
  setupFiles: ['<rootDir>/src/test/setup-test.env.ts'],
};
