const config = require('../../jest.config.cjs');

module.exports = {
  ...config,
  collectCoverageFrom: ['src/**/*.ts'],       // Generate coverage report from src dir
  roots: ['<rootDir>/tests'],                 // All test files are in the tests directory
};
