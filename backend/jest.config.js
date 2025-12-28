
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)'],
    globalSetup: './jest.global-setup.js',
    globalTeardown: './jest.global-teardown.js',
};
