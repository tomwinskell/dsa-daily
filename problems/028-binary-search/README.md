# 28. Binary Search

**Easy** · Binary Search · [LeetCode](https://leetcode.com/problems/binary-search/)

You are given an array of distinct integers sorted in ascending order, and a target value. Return the index where the target sits in the array, or `-1` if it is not there.

## Examples

| `nums` | `target` | result | why |
| --- | --- | --- | --- |
| `[-1, 0, 3, 5, 9, 12]` | `9` | `4` | `nums[4]` is `9` |
| `[-1, 0, 3, 5, 9, 12]` | `2` | `-1` | `2` is not in the array |
| `[5]` | `5` | `0` | single element match |

## Constraints

- `1 <= nums.length <= 10_000` in the examples, but the tests also use arrays of several hundred thousand elements
- All values in `nums` are distinct and sorted ascending
- `-10_000_000 <= nums[i], target <= 10_000_000`

## Aim for

O(log n) time per lookup and O(1) extra space. The large test runs many lookups on a big array, so a linear scan will time out.

## How to run

Edit `solution.ts`, then `npm run submit -- 28` (or `npm run dev -- 28` to re-run on every save).
