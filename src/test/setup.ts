/// <reference types="@testing-library/jest-dom" />
import "@testing-library/jest-dom/vitest";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// jsdom doesn't implement IntersectionObserver / ResizeObserver
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}
class RO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
// @ts-expect-error polyfill
window.IntersectionObserver = IO;
// @ts-expect-error polyfill
window.ResizeObserver = RO;

// Stub scrollTo
window.scrollTo = () => {};
