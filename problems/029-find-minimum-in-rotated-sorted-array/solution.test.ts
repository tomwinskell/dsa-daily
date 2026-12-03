import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { findMin } from './solution';

function rotate(nums: number[], k: number): number[] {
  const r = k % nums.length;
  return [...nums.slice(r), ...nums.slice(0, r)];
}

describe('Find Minimum in Rotated Sorted Array', () => {
  it('example 1: rotated by 3 of 5', () =>
    expect(findMin([3, 4, 5, 1, 2])).toBe(1));
  it('example 2: rotated by 4 of 7', () =>
    expect(findMin([4, 5, 6, 7, 0, 1, 2])).toBe(0));
  it('example 3: not rotated', () =>
    expect(findMin([11, 13, 15, 17])).toBe(11));
  it('single element', () => expect(findMin([7])).toBe(7));
  it('two elements, rotated', () => expect(findMin([2, 1])).toBe(1));
  it('two elements, not rotated', () => expect(findMin([1, 2])).toBe(1));
  it('rotated by one (minimum is last)', () =>
    expect(findMin([2, 3, 4, 5, 1])).toBe(1));
  it('rotated so the minimum is second', () =>
    expect(findMin([5, 1, 2, 3, 4])).toBe(1));
  it('all negative values', () =>
    expect(findMin([-3, -2, -9, -8, -5])).toBe(-9));
  it('negative and positive values', () =>
    expect(findMin([2, 5, 9, -4, -1, 0])).toBe(-4));
  it('every rotation of arrays of length 1 to 12 gives the minimum', () => {
    for (let n = 1; n <= 12; n++) {
      const sorted = Array.from({ length: n }, (_, i) => i * 2 - 7);
      for (let k = 0; k < n; k++) {
        expect(findMin(rotate(sorted, k)), `n=${n}, k=${k}`).toBe(sorted[0]);
      }
    }
  });
  it('large arrays, many repeated queries', () => {
    const n = 200_000;
    const sorted = Array.from({ length: n }, (_, i) => i * 7 - 300_000);
    const rand = seededRandom(29);
    const arrays = [0, 1, n - 1, Math.floor(rand() * n), Math.floor(rand() * n)].map(
      (k) => rotate(sorted, k),
    );
    expectFast(() => {
      for (let i = 0; i < 100_000; i++) {
        const got = findMin(arrays[i % arrays.length]);
        if (got !== sorted[0]) throw new Error(`wrong minimum ${got}`);
      }
    }, 1500);
  });
});
