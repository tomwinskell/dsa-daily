import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { TimeMap } from './solution';

describe('Time Based Key-Value Store', () => {
  it('example: values are found at or after their timestamp', () => {
    const m = new TimeMap();
    m.set('a', 'x', 1);
    expect(m.get('a', 1)).toBe('x');
    expect(m.get('a', 3)).toBe('x');
    m.set('a', 'y', 4);
    expect(m.get('a', 4)).toBe('y');
    expect(m.get('a', 5)).toBe('y');
  });
  it('a timestamp before the first entry returns an empty string', () => {
    const m = new TimeMap();
    m.set('a', 'x', 5);
    expect(m.get('a', 4)).toBe('');
  });
  it('an unknown key returns an empty string', () => {
    const m = new TimeMap();
    m.set('a', 'x', 1);
    expect(m.get('b', 9)).toBe('');
  });
  it('get on an empty store returns an empty string', () => {
    expect(new TimeMap().get('a', 1)).toBe('');
  });
  it('picks the latest earlier entry among many', () => {
    const m = new TimeMap();
    m.set('k', 'v10', 10);
    m.set('k', 'v20', 20);
    m.set('k', 'v30', 30);
    m.set('k', 'v40', 40);
    expect(m.get('k', 9)).toBe('');
    expect(m.get('k', 10)).toBe('v10');
    expect(m.get('k', 25)).toBe('v20');
    expect(m.get('k', 39)).toBe('v30');
    expect(m.get('k', 40)).toBe('v40');
    expect(m.get('k', 1000)).toBe('v40');
  });
  it('keys do not interfere with each other', () => {
    const m = new TimeMap();
    m.set('a', 'a1', 1);
    m.set('b', 'b2', 2);
    m.set('a', 'a3', 3);
    expect(m.get('a', 2)).toBe('a1');
    expect(m.get('b', 2)).toBe('b2');
    expect(m.get('b', 3)).toBe('b2');
    expect(m.get('a', 3)).toBe('a3');
  });
  it('interleaved sets and gets see only what has been set so far', () => {
    const m = new TimeMap();
    m.set('k', 'one', 1);
    expect(m.get('k', 10)).toBe('one');
    m.set('k', 'two', 5);
    expect(m.get('k', 10)).toBe('two');
    expect(m.get('k', 4)).toBe('one');
  });
  it('the same value can be stored at different timestamps', () => {
    const m = new TimeMap();
    m.set('k', 'same', 1);
    m.set('k', 'same', 2);
    expect(m.get('k', 1)).toBe('same');
    expect(m.get('k', 2)).toBe('same');
    expect(m.get('k', 0)).toBe('');
  });
  it('very large timestamps work', () => {
    const m = new TimeMap();
    m.set('k', 'late', 10_000_000);
    expect(m.get('k', 9_999_999)).toBe('');
    expect(m.get('k', 10_000_000)).toBe('late');
  });
  it('a long history for one key with many lookups is fast', () => {
    const n = 100_000;
    const m = new TimeMap();
    // value i is stored at timestamp 2 * i + 2, so the answer for t is known exactly
    for (let i = 0; i < n; i++) m.set('big', `v${i}`, 2 * i + 2);
    const rand = seededRandom(32);
    const queries: number[] = [];
    for (let q = 0; q < 100_000; q++) queries.push(Math.floor(rand() * (2 * n + 10)));
    const results = expectFast(() => queries.map((t) => m.get('big', t)), 1000);
    for (let q = 0; q < queries.length; q++) {
      const t = queries[q];
      const expected = t < 2 ? '' : `v${Math.min(n - 1, Math.floor((t - 2) / 2))}`;
      if (results[q] !== expected) {
        throw new Error(`get('big', ${t}) returned '${results[q]}', expected '${expected}'`);
      }
    }
  });
});
