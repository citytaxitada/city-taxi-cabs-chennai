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
// Assign on globalThis so bare `ResizeObserver` references in components work
(globalThis as any).IntersectionObserver = IO;
(globalThis as any).ResizeObserver = RO;

// Stub scrollTo
window.scrollTo = () => {};
