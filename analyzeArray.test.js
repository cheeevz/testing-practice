import analyzeArray from './analyzeArray';

test('analyze an array of numbers', () => {
    const array = [1, 2, 3, 4, 5];
    const result = analyzeArray(array);
    expect(result).toEqual({
        average: 3,
        min: 1,
        max: 5,
        length: 5
    });
});

test('analyze an array with negative numbers', () => {
    const array = [-1, -2, -3, -4, -5];
    const result = analyzeArray(array);
    expect(result).toEqual({
        average: -3,
        min: -5,
        max: -1,
        length: 5
    });
});

test('analyze an array with mixed numbers', () => {
    const array = [-1, 0, 1, 2, 3];
    const result = analyzeArray(array);
    expect(result).toEqual({
        average: 1,
        min: -1,
        max: 3,
        length: 5
    });
});

test('analyze an empty array', () => {
    const array = [];
    const result = analyzeArray(array);
    expect(result).toBeNull();
});

test('analyze a non-array input', () => {
    const input = 'not an array';
    const result = analyzeArray(input);
    expect(result).toBeNull();
});

test('analyze an array with one element', () => {
    const array = [42];
    const result = analyzeArray(array);
    expect(result).toEqual({
        average: 42,
        min: 42,
        max: 42,
        length: 1
    });
});