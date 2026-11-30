# 26. Longest Palindromic Substring

**Medium** · Strings · [LeetCode](https://leetcode.com/problems/longest-palindromic-substring/)

Given a string `s`, return the longest contiguous piece of `s` that reads the same forwards and backwards. If several
pieces tie for longest, any of them is accepted.

## Examples

| `s` | Output | Why |
| --- | --- | --- |
| `"babad"` | `"bab"` (or `"aba"`) | both are palindromes of length 3, and nothing longer exists |
| `"cbbd"` | `"bb"` | the only palindrome of length 2 or more |
| `"x"` | `"x"` | a single character is a palindrome |

## Constraints

- `1 <= s.length <= 4000`
- `s` consists of lowercase and uppercase English letters and digits

## Aim for

`O(n^2)` time or better, and no more than `O(1)` extra space beyond the answer (or `O(n)` if you prefer).

## How to run

```
npm run submit -- 26
```
