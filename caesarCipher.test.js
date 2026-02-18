import caesarCipher from './caesarCipher';

test('caesar cipher with a shift of 1', () => {
    expect(caesarCipher('hello', 1)).toBe('ifmmp');
    expect(caesarCipher('world', 1)).toBe('xpsme');
    expect(caesarCipher('javascript', 1)).toBe('kbwbtdsjqu');
});

test('caesar cipher with a shift of 3', () => {
    expect(caesarCipher('hello', 3)).toBe('khoor');
    expect(caesarCipher('world', 3)).toBe('zruog');
    expect(caesarCipher('javascript', 3)).toBe('mdydvfulsw');
});

test('caesar cipher with a shift of -1', () => {
    expect(caesarCipher('hello', -1)).toBe('gdkkn');
    expect(caesarCipher('world', -1)).toBe('vnqkc');
    expect(caesarCipher('javascript', -1)).toBe('izuzrbqhos');
});

test('caesar cipher with a shift of -3', () => {
    expect(caesarCipher('hello', -3)).toBe('ebiil');
    expect(caesarCipher('world', -3)).toBe('tloia');
    expect(caesarCipher('javascript', -3)).toBe('gxsxpzofmq');
});

test('caesar cipher with non-alphabetic characters', () => {
    expect(caesarCipher('hello, world!', 1)).toBe('ifmmp, xpsme!');
    expect(caesarCipher('javascript is great!', 3)).toBe('mdydvfulsw lv juhdw!');
    expect(caesarCipher('12345', 2)).toBe('12345');
});

test('caesar cipher with an empty string', () => {
    expect(caesarCipher('', 1)).toBe('');
    expect(caesarCipher('', -3)).toBe('');
});

test('caesar cipher with a shift of 0', () => {
    expect(caesarCipher('hello', 0)).toBe('hello');
    expect(caesarCipher('world', 0)).toBe('world');
    expect(caesarCipher('javascript', 0)).toBe('javascript');
}); 
