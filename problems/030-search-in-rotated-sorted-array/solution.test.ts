import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { search } from './solution';

function rotate(nums: number[], k: number): number[] {
  const r = k % nums.length;
  return [...nums.slice(r), ...nums.slice(0, r)];
}

describe('Search in Rotated Sorted Array', () => {
  it('example 1: target in the rotated part', () =>
    expect(search([4, 5, 6, 7, 0, 1, 2], 0)).toBe(4));
  it('example 2: target missing', () =>
    expect(search([4, 5, 6, 7, 0, 1, 2], 3)).toBe(-1));
  it('example 3: single element, missing', () =>
    expect(search([1], 0)).toBe(-1));
  it('single element, present', () => expect(search([1], 1)).toBe(0));
  it('two elements, rotated, find first', () =>
    expect(search([3, 1], 3)).toBe(0));
  it('two elements, rotated, find second', () =>
    expect(search([3, 1], 1)).toBe(1));
  it('not rotated', () => expect(search([1, 3, 5, 7, 9], 7)).toBe(3));
  it('target is the first element', () =>
    expect(search([6, 7, 8, 1, 2, 3, 4], 6)).toBe(0));
  it('target is the last element', () =>
    expect(search([6, 7, 8, 1, 2, 3, 4], 4)).toBe(6));
  it('target smaller than everything', () =>
    expect(search([6, 7, 8, 1, 2, 3, 4], 0)).toBe(-1));
  it('target larger than everything', () =>
    expect(search([6, 7, 8, 1, 2, 3, 4], 9)).toBe(-1));
  it('negative values', () => {
    expect(search([2, 5, 9, -4, -1, 0], -1)).toBe(4);
    expect(search([2, 5, 9, -4, -1, 0], -3)).toBe(-1);
  });
  it('every rotation of arrays of length 1 to 12, every present and absent target', () => {
    for (let n = 1; n <= 12; n++) {
      const sorted = Array.from({ length: n }, (_, i) => i * 2 - 7);
      for (let k = 0; k < n; k++) {
        const arr = rotate(sorted, k);
        for (let t = -10; t <= 2 * n; t++) {
          const expected = arr.indexOf(t);
          expect(search(arr, t), `nums=${JSON.stringify(arr)} target=${t}`).toBe(expected);
        }
      }
    }
  });
  it('large array: many lookups run fast', () => {
    const n = 100_000;
    const sorted = Array.from({ length: n }, (_, i) => i * 3 - 50_000);
    const rand = seededRandom(30);
    const arr = rotate(sorted, 37_113);
    const queries: number[] = [];
    for (let i = 0; i < 20_000; i++) {
      const idx = Math.floor(rand() * n);
      queries.push(i % 2 === 0 ? sorted[idx] : sorted[idx] + 1);
    }
    const results = expectFast(() => queries.map((q) => search(arr, q)), 1000);
    queries.forEach((q, i) => {
      const expected = i % 2 === 0 ? (Math.floor((q + 50_000) / 3) + n - 37_113) % n : -1;
      expect(results[i]).toBe(expected);
    });
  });
});
