import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { findMedianSortedArrays } from './solution';

describe('Median of Two Sorted Arrays', () => {
  it('example 1: odd total length', () =>
    expect(findMedianSortedArrays([1, 3], [2])).toBe(2));
  it('example 2: even total length averages the middle pair', () =>
    expect(findMedianSortedArrays([1, 2], [3, 4])).toBe(2.5));
  it('example 3: first array empty', () =>
    expect(findMedianSortedArrays([], [5])).toBe(5));
  it('second array empty, even length', () =>
    expect(findMedianSortedArrays([1, 2, 3, 4], [])).toBe(2.5));
  it('single element in each array', () =>
    expect(findMedianSortedArrays([1], [2])).toBe(1.5));
  it('all of one array comes before the other', () =>
    expect(findMedianSortedArrays([1, 2, 3], [10, 11, 12, 13])).toBe(10));
  it('all of one array comes after the other', () =>
    expect(findMedianSortedArrays([10, 11, 12, 13], [1, 2, 3])).toBe(10));
  it('one array sits entirely inside the other', () =>
    expect(findMedianSortedArrays([4, 5, 6], [1, 2, 3, 7, 8, 9])).toBe(5));
  it('duplicates across both arrays', () =>
    expect(findMedianSortedArrays([2, 2, 2], [2, 2])).toBe(2));
  it('negative numbers and zero', () =>
    expect(findMedianSortedArrays([-5, -3, 0], [-4, -2, 1, 2])).toBe(-2));
  it('extreme values average without losing precision', () =>
    expect(findMedianSortedArrays([-1_000_000_000], [1_000_000_000])).toBe(0));
  it('interleaved arrays of very different sizes', () =>
    expect(findMedianSortedArrays([5], [1, 2, 3, 4, 6, 7, 8, 9])).toBe(5));
  it('does not modify its inputs', () => {
    const a = [1, 4, 7];
    const b = [2, 3, 9, 10];
    findMedianSortedArrays(a, b);
    expect(a).toEqual([1, 4, 7]);
    expect(b).toEqual([2, 3, 9, 10]);
  });

  it('matches a sorted-merge answer on many small random cases', () => {
    const rand = seededRandom(33);
    for (let round = 0; round < 500; round++) {
      const m = Math.floor(rand() * 8);
      const n = Math.floor(rand() * 8) + (m === 0 ? 1 : 0);
      const a = Array.from({ length: m }, () => Math.floor(rand() * 21) - 10).sort((x, y) => x - y);
      const b = Array.from({ length: n }, () => Math.floor(rand() * 21) - 10).sort((x, y) => x - y);
      const all = [...a, ...b].sort((x, y) => x - y);
      const mid = all.length >> 1;
      const expected = all.length % 2 === 1 ? all[mid] : (all[mid - 1] + all[mid]) / 2;
      expect(findMedianSortedArrays(a, b), `a=${JSON.stringify(a)} b=${JSON.stringify(b)}`).toBe(expected);
    }
  });

  it('large input: 5,000,000 evens and 5,000,000 odds', () => {
    const n = 5_000_000;
    const evens = Array.from({ length: n }, (_, i) => 2 * i);
    const odds = Array.from({ length: n }, (_, i) => 2 * i + 1);
    const result = expectFast(() => findMedianSortedArrays(evens, odds), 5);
    expect(result).toBe(n - 0.5);
  });

  it('large input: very uneven sizes, 1 element against 6,000,000', () => {
    const big = Array.from({ length: 6_000_000 }, (_, i) => i);
    const result = expectFast(() => findMedianSortedArrays(big, [-1]), 5);
    expect(result).toBe(2_999_999);
  });

  it('large input: two huge blocks that do not overlap', () => {
    const low = Array.from({ length: 4_000_000 }, (_, i) => i);
    const high = Array.from({ length: 4_000_000 }, (_, i) => 10_000_000 + i);
    const result = expectFast(() => findMedianSortedArrays(high, low), 5);
    expect(result).toBe((3_999_999 + 10_000_000) / 2);
  });
});
