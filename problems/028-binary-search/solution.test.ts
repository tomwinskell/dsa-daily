import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { search } from './solution';

describe('Binary Search', () => {
  it('example 1: target in the middle-right', () =>
    expect(search([-1, 0, 3, 5, 9, 12], 9)).toBe(4));
  it('example 2: target missing between values', () =>
    expect(search([-1, 0, 3, 5, 9, 12], 2)).toBe(-1));
  it('example 3: single element match', () => expect(search([5], 5)).toBe(0));
  it('single element, no match', () => expect(search([5], 3)).toBe(-1));
  it('target is the first element', () =>
    expect(search([1, 4, 7, 10], 1)).toBe(0));
  it('target is the last element', () =>
    expect(search([1, 4, 7, 10], 10)).toBe(3));
  it('target smaller than everything', () =>
    expect(search([1, 4, 7, 10], -5)).toBe(-1));
  it('target larger than everything', () =>
    expect(search([1, 4, 7, 10], 99)).toBe(-1));
  it('negative numbers', () =>
    expect(search([-30, -20, -10, -5], -10)).toBe(2));
  it('two elements, both positions', () => {
    expect(search([2, 8], 2)).toBe(0);
    expect(search([2, 8], 8)).toBe(1);
  });
  it('every element of an even-length and odd-length array is found', () => {
    for (const n of [6, 7, 8, 9]) {
      const nums = Array.from({ length: n }, (_, i) => i * 3 - 4);
      nums.forEach((v, i) => expect(search(nums, v)).toBe(i));
    }
  });
  it('large array with many lookups finishes quickly', () => {
    const n = 500_000;
    const nums = new Array<number>(n);
    for (let i = 0; i < n; i++) nums[i] = i * 2 - 400_000;
    const rand = seededRandom(28);
    const queries: number[] = [];
    for (let q = 0; q < 10_000; q++) {
      queries.push(Math.floor(rand() * (n * 2 + 10)) - 400_005);
    }
    const results = expectFast(() => queries.map((t) => search(nums, t)), 300);
    queries.forEach((t, q) => {
      const rel = t + 400_000;
      const expected = rel >= 0 && rel % 2 === 0 && rel / 2 < n ? rel / 2 : -1;
      expect(results[q]).toBe(expected);
    });
  });
});
