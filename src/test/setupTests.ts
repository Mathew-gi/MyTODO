import '@testing-library/jest-dom';

if (!globalThis.crypto || !('randomUUID' in globalThis.crypto)) {
  let counter = 0;
  (globalThis as any).crypto = {
    randomUUID: () => `test-id-${++counter}`,
  };
}

beforeEach(() => {
  localStorage.clear();
});
