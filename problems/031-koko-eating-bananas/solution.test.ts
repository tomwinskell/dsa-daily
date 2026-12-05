import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { minEatingSpeed } from './solution';

describe('Koko Eating Bananas', () => {
  it('example 1: [3, 6, 7, 11] in 8 hours', () =>
    expect(minEatingSpeed([3, 6, 7, 11], 8)).toBe(4));
  it('example 2: one hour per pile means the largest pile', () =>
    expect(minEatingSpeed([30, 11, 23, 4, 20], 5)).toBe(30));
  it('example 3: one spare hour', () =>
    expect(minEatingSpeed([30, 11, 23, 4, 20], 6)).toBe(23));
  it('single pile, plenty of time', () =>
    expect(minEatingSpeed([10], 10)).toBe(1));
  it('single pile, split over several hours', () =>
    expect(minEatingSpeed([10], 3)).toBe(4));
  it('single pile of one banana', () =>
    expect(minEatingSpeed([1], 1)).toBe(1));
  it('speed of 1 is enough when h equals the total', () =>
    expect(minEatingSpeed([1, 2, 3, 4], 10)).toBe(1));
  it('partial hours are wasted: [2, 2] in 3 hours needs speed 2', () =>
    expect(minEatingSpeed([2, 2], 3)).toBe(2));
  it('all piles equal, h is a multiple of the pile count', () =>
    expect(minEatingSpeed([9, 9, 9], 9)).toBe(3));
  it('huge pile values stay exact', () =>
    expect(minEatingSpeed([1_000_000_000], 1)).toBe(1_000_000_000));
  it('huge pile, two hours', () =>
    expect(minEatingSpeed([1_000_000_000], 2)).toBe(500_000_000));

  it('large input: 100,000 equal piles of a billion, two hours each', () => {
    const piles = new Array<number>(100_000).fill(1_000_000_000);
    const result = expectFast(() => minEatingSpeed(piles, 200_000), 500);
    expect(result).toBe(500_000_000);
  });

  it('large input: random small piles plus one giant pile, h equals pile count', () => {
    const rand = seededRandom(31);
    const piles = Array.from({ length: 100_000 }, () => 1 + Math.floor(rand() * 1000));
    piles[54_321] = 999_999_937;
    const result = expectFast(() => minEatingSpeed(piles, piles.length), 500);
    expect(result).toBe(999_999_937);
  });

  it('large input: repeated calls with growing h on a big array', () => {
    const piles = new Array<number>(100_000).fill(1_000_000_000);
    expectFast(() => {
      for (let c = 1; c <= 5; c++) {
        expect(minEatingSpeed(piles, 100_000 * c)).toBe(Math.ceil(1_000_000_000 / c));
      }
    }, 1500);
  });
});
