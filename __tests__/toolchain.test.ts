// Proves the test toolchain runs. Not a feature test.
describe('toolchain', () => {
  it('runs a TypeScript test with the jest-expo preset', () => {
    expect(1 + 1).toBe(2);
  });
});
