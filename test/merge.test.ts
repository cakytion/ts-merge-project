import { merge } from '../src/merge';
describe('Merge function', () => {
  it('merges arrays of the same size', () => {
    expect(merge([1, 3, 5], [2, 4, 6], [9, 8, 7])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });
  it('merges arrays of different sizes', () => {
    expect(merge([1, 5], [2, 3, 4, 6], [10])).toEqual([1, 2, 3, 4, 5, 6, 10]);
  });
  it('handles empty arrays', () => {
    expect(merge([], [1, 2], [])).toEqual([1, 2]);
    expect(merge([], [], [])).toEqual([]);
  });
  it('works with negative and duplicate numbers', () => {
    const c1 = [-5, 0, 5];
    const c2 = [-10, -2, 2];
    const c3 = [10, 1, -15];
    expect(merge(c1, c2, c3)).toEqual([-15, -10, -5, -2, 0, 1, 2, 5, 10]);
  });
});