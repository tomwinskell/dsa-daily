import { describe, expect, it } from 'vitest';
import { expectFast, seededRandom } from '../../lib/testing';
import { longestPalindrome } from './solution';

function isPalindrome(str: string): boolean {
  for (let i = 0, j = str.length - 1; i < j; i++, j--) if (str[i] !== str[j]) return false;
  return true;
}

/** Result must be a contiguous palindromic piece of `s` with the expected (maximum) length. */
function expectPalindrome(s: string, result: string, expectedLength: number) {
  expect(result.length, 'length of the longest palindrome').toBe(expectedLength);
  expect(s.includes(result), 'result must be a contiguous piece of s').toBe(true);
  expect(isPalindrome(result), 'result must read the same in both directions').toBe(true);
}

describe('Longest Palindromic Substring', () => {
  it('example 1: two valid answers of length 3', () => {
    expectPalindrome('babad', longestPalindrome('babad'), 3);
  });
  it('example 2: even-length palindrome', () => {
    expect(longestPalindrome('cbbd')).toBe('bb');
  });
  it('example 3: single character', () => {
    expect(longestPalindrome('x')).toBe('x');
  });
  it('whole string is a palindrome (odd length)', () => {
    expect(longestPalindrome('racecar')).toBe('racecar');
  });
  it('whole string is a palindrome (even length)', () => {
    expect(longestPalindrome('abccba')).toBe('abccba');
  });
  it('no repeated characters: any single character is valid', () => {
    expectPalindrome('abcdef', longestPalindrome('abcdef'), 1);
  });
  it('all identical characters', () => {
    expect(longestPalindrome('aaaaaaa')).toBe('aaaaaaa');
  });
  it('palindrome at the very end of the string', () => {
    expect(longestPalindrome('xyzabcba')).toBe('abcba');
  });
  it('palindrome at the very start of the string', () => {
    expect(longestPalindrome('abcbaxyz')).toBe('abcba');
  });
  it('case and digits are distinct characters', () => {
    expectPalindrome('Aa1a', longestPalindrome('Aa1a'), 3);
  });
  it('a longer palindrome hidden among shorter ones', () => {
    expect(longestPalindrome('abaxabaxabb')).toBe('baxabaxab');
  });
  it('large input: long runs with a break, must be fast', () => {
    const s = 'a'.repeat(2000) + 'bc' + 'a'.repeat(1998);
    const result = expectFast(() => longestPalindrome(s), 1000);
    expect(result).toBe('a'.repeat(2000));
  });
  it('large input: seeded random string, must be fast', () => {
    const rand = seededRandom(26);
    let s = '';
    for (let i = 0; i < 4000; i++) s += String.fromCharCode(97 + Math.floor(rand() * 26));
    const planted = 'qzxwvutsrqponmlkjihgfedcbaabcdefghijklmnopqrstuvwxzq';
    s = s.slice(0, 1500) + planted + s.slice(1500 + planted.length);
    const result = expectFast(() => longestPalindrome(s), 1000);
    expectPalindrome(s, result, planted.length);
  });
});
