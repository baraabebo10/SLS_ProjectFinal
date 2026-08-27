module.exports = {
    // Pages are loaded into an explicit JSDOM instance per test, so the tests
    // themselves run in plain node.
    testEnvironment: 'node',
    testMatch: ['**/tests/**/*.test.js'],
    collectCoverageFrom: ['script.js'],
    coverageReporters: ['text', 'lcov']
};
