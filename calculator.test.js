import calculator from './calculator';

test('add two numbers', () => {
    expect(calculator('add', 2, 3)).toBe(5);
    expect(calculator('add', -1, 1)).toBe(0);
    expect(calculator('add', 0, 0)).toBe(0);
});

test('subtract two numbers', () => {
    expect(calculator('subtract', 5, 2)).toBe(3);
    expect(calculator('subtract', 1, -1)).toBe(2);
    expect(calculator('subtract', 0, 0)).toBe(0);
});

test('multiply two numbers', () => {
    expect(calculator('multiply', 2, 3)).toBe(6);
    expect(calculator('multiply', -1, 1)).toBe(-1);
    expect(calculator('multiply', 0, 5)).toBe(0);
});

test('divide two numbers', () => {
    expect(calculator('divide', 6, 3)).toBe(2);
    expect(calculator('divide', 1, -1)).toBe(-1);
    expect(() => calculator('divide', 5, 0)).toThrow('Cannot divide by zero');
});