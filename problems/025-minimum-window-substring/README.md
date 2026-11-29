# 25. Minimum Window Substring

**Hard** · Strings · [LeetCode](https://leetcode.com/problems/minimum-window-substring/)

You are given two strings, `s` and `t`. Find the shortest contiguous piece of `s` that contains every character of `t`,
including duplicates: if `t` has two `a`s, the piece needs at least two `a`s. Return that piece, or the empty string
if no such piece exists. When several pieces tie for shortest, any of them is accepted.

## Examples

| `s` | `t` | Output | Why |
| --- | --- | --- | --- |
| `"ADOBECODEBANC"` | `"ABC"` | `"BANC"` | shortest piece holding an `A`, a `B` and a `C` |
| `"a"` | `"a"` | `"a"` | the whole string is needed |
| `"a"` | `"aa"` | `""` | `s` only has one `a` |

## Constraints

- `0 <= s.length, t.length <= 10^5`
- `s` and `t` consist of uppercase and lowercase English letters
- If `t` is empty, return `""`

## Aim for

`O(s.length + t.length)` time.

## How to run

```
npm run submit -- 25
```
