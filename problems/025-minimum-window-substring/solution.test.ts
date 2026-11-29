import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { minWindow } from './solution';

function counts(str: string): Map<string, number> {
  const m = new Map<string, number>();
  for (const c of str) m.set(c, (m.get(c) ?? 0) + 1);
  return m;
}

/** Checks that `result` is a substring of `s` covering `t`, with the expected (shortest) length. */
function expectWindow(s: string, t: string, result: string, expectedLength: number) {
  expect(result.length).toBe(expectedLength);
  if (expectedLength === 0) return;
  expect(s.includes(result), 'result must be a contiguous piece of s').toBe(true);
  const have = counts(result);
  for (const [c, n] of counts(t)) {
    expect(have.get(c) ?? 0, `window is missing enough "${c}"`).toBeGreaterThanOrEqual(n);
  }
}

describe('Minimum Window Substring', () => {
  it('example 1: window in the middle-right of the string', () => {
    expectWindow('ADOBECODEBANC', 'ABC', minWindow('ADOBECODEBANC', 'ABC'), 4);
  });
  it('example 2: whole string is the window', () => {
    expect(minWindow('a', 'a')).toBe('a');
  });
  it('example 3: not enough copies of a character', () => {
    expect(minWindow('a', 'aa')).toBe('');
  });
  it('t longer than s', () => {
    expect(minWindow('ab', 'abc')).toBe('');
  });
  it('empty s', () => {
    expect(minWindow('', 'a')).toBe('');
  });
  it('empty t', () => {
    expect(minWindow('abc', '')).toBe('');
  });
  it('duplicates in t must all be covered', () => {
    expect(minWindow('aa', 'aa')).toBe('aa');
    expectWindow('abaaab', 'aab', minWindow('abaaab', 'aab'), 3);
  });
  it('a character of t that never appears in s', () => {
    expect(minWindow('abcdef', 'abz')).toBe('');
  });
  it('window equals t in a different order', () => {
    expect(minWindow('abc', 'cba')).toBe('abc');
  });
  it('extra characters that are not in t are skipped', () => {
    expectWindow('bba', 'ab', minWindow('bba', 'ab'), 2);
  });
  it('shortest window is at the very end', () => {
    expect(minWindow('aaflslflsldkalskaaa', 'aaa')).toBe('aaa');
  });
  it('case sensitivity matters', () => {
    expect(minWindow('aA', 'Aa')).toBe('aA');
    expect(minWindow('abc', 'B')).toBe('');
  });
  it('large input: 50,000 characters with a known tight window', () => {
    const s = 'a'.repeat(25000) + 'b'.repeat(25000);
    expectWindow(s, 'ab', expectFast(() => minWindow(s, 'ab'), 500), 2);
  });
  it('large input: alternating characters and a 1,000-character target', () => {
    const s = 'ab'.repeat(50000);
    const t = 'a'.repeat(500) + 'b'.repeat(500);
    expectWindow(s, t, expectFast(() => minWindow(s, t), 500), 1000);
  });
  it('large input: random noise around a planted window', () => {
    const rand = seededRandom(25);
    const noise = 'xyz';
    let left = '';
    let right = '';
    for (let i = 0; i < 40000; i++) left += noise[Math.floor(rand() * 3)];
    for (let i = 0; i < 40000; i++) right += noise[Math.floor(rand() * 3)];
    const s = left + 'qwe' + right;
    expect(expectFast(() => minWindow(s, 'ewq'), 500)).toBe('qwe');
  });
});
