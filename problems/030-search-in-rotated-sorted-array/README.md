# 30. Search in Rotated Sorted Array

**Medium** · Binary Search · [LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/)

An array of distinct integers was sorted in ascending order and then rotated: some number of elements were moved from the front to the back, keeping their order. For example, `[0, 1, 2, 4, 5, 6, 7]` rotated by 3 becomes `[4, 5, 6, 7, 0, 1, 2]`. A rotation of 0 leaves the array unchanged.

Given such an array and a `target`, return the index where `target` sits, or `-1` if it is not in the array. You are not told how many positions the array was rotated.

## Examples

| `nums` | `target` | result |
| --- | --- | --- |
| `[4, 5, 6, 7, 0, 1, 2]` | `0` | `4` |
| `[4, 5, 6, 7, 0, 1, 2]` | `3` | `-1` |
| `[1]` | `0` | `-1` |

## Constraints

- `1 <= nums.length <= 5_000` in the examples, but the tests also use arrays of 100,000 elements
- All values are distinct
- Values and `target` may be negative

## Aim for

O(log n) time and O(1) extra space. The large test calls your function many times on a big array, so a linear scan will time out.

## How to run

Edit `solution.ts`, then `npm run submit -- 30` (or `npm run dev -- 30` to re-run on every save).
