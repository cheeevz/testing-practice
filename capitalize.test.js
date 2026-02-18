import capitalize from './capitalize';

test('capitalize the first letter of a string', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('world')).toBe('World');
    expect(capitalize('javascript')).toBe('Javascript');
});