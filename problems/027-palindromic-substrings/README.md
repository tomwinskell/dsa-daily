# 27. Palindromic Substrings

**Medium** · Strings · [LeetCode](https://leetcode.com/problems/palindromic-substrings/)

Given a string `s`, count how many of its substrings are palindromes (they read the same forwards and backwards).

A substring is a contiguous run of characters. Substrings at different positions count separately, even when their text is identical, and a single character is always a palindrome.

## Examples

| `s` | result | why |
| --- | --- | --- |
| `"abc"` | `3` | `"a"`, `"b"`, `"c"` |
| `"aaa"` | `6` | `"a"` x3, `"aa"` x2, `"aaa"` |
| `"abba"` | `6` | `"a"` x2, `"b"` x2, `"bb"`, `"abba"` |

## Constraints

- `1 <= s.length <= 5_000`
- `s` consists of lowercase English letters.

## Aim for

Better than checking every substring from scratch. The largest test input is big enough that O(n³) will time out; O(n²) is fine.

## How to run

Edit `solution.ts`, then `npm run submit -- 27` (or `npm run dev -- 27` to re-run on every save).
