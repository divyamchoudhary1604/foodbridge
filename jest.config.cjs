module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "^.*/config/env$": "<rootDir>/src/__mocks__/env.js",
  },
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },
};
