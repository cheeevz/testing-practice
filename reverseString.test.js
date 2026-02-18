import reverseString from './reverseString';

test('reverse a string', () => {
    expect(reverseString('hello')).toBe('olleh');
    expect(reverseString('world')).toBe('dlrow');
    expect(reverseString('javascript')).toBe('tpircsavaj');
});