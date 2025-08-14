// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
// src/setupTests.js
import '@testing-library/jest-dom';
// src/setupTests.js
global.alert = jest.fn();

global.fetch = jest.fn();
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ meals: [{ idMeal: "123", strMeal: "Test Meal" }] }),
  })
);

import "whatwg-fetch";
// Ignore specific React Router warnings in tests
const originalWarn = console.warn;
beforeAll(() => {
  console.warn = (...args) => {
    if (
      typeof args[0] === "string" &&
      (args[0].includes("React Router Future Flag Warning") ||
       args[0].includes("Relative route resolution within Splat routes is changing"))
    ) {
      return;
    }
    originalWarn(...args);
  };
});

afterAll(() => {
  console.warn = originalWarn;
});
