import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { countSubstrings } from './solution';

describe('Palindromic Substrings', () => {
  it('example 1: "abc" has only single-letter palindromes', () =>
    expect(countSubstrings('abc')).toBe(3));
  it('example 2: "aaa" counts every substring', () =>
    expect(countSubstrings('aaa')).toBe(6));
  it('example 3: "abba" includes an even-length palindrome', () =>
    expect(countSubstrings('abba')).toBe(6));
  it('single character', () => expect(countSubstrings('z')).toBe(1));
  it('two different characters', () => expect(countSubstrings('ab')).toBe(2));
  it('two equal characters', () => expect(countSubstrings('aa')).toBe(3));
  it('odd palindrome with distinct ends: "racecar"', () =>
    expect(countSubstrings('racecar')).toBe(10));
  it('mixed odd and even: "aabaa"', () =>
    expect(countSubstrings('aabaa')).toBe(9));
  it('identical text at different positions counts separately: "abab"', () =>
    expect(countSubstrings('abab')).toBe(6));
  it('random string matches a brute-force count', () => {
    const rand = seededRandom(27);
    for (let t = 0; t < 20; t++) {
      const len = 1 + Math.floor(rand() * 30);
      let s = '';
      for (let i = 0; i < len; i++) s += 'abc'[Math.floor(rand() * 3)];
      let expected = 0;
      for (let i = 0; i < len; i++) {
        for (let j = i; j < len; j++) {
          const sub = s.slice(i, j + 1);
          if (sub === [...sub].reverse().join('')) expected++;
        }
      }
      expect(countSubstrings(s), `s = "${s}"`).toBe(expected);
    }
  });
  it('large input: 5000 identical letters', () => {
    const n = 5000;
    const result = expectFast(() => countSubstrings('a'.repeat(n)), 1500);
    expect(result).toBe((n * (n + 1)) / 2);
  });
  it('large input: 4000 alternating letters', () => {
    const n = 4000;
    const s = 'ab'.repeat(n / 2);
    let expected = 0;
    for (let i = 0; i < n; i++) expected += Math.min(i, n - 1 - i) + 1;
    expect(expectFast(() => countSubstrings(s), 1500)).toBe(expected);
  });
});
