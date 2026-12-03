# 29. Find Minimum in Rotated Sorted Array

**Medium** · Binary Search · [LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

An array of distinct integers was sorted in ascending order and then rotated: some number of elements were moved from the front to the back, keeping their order. For example, `[0, 1, 2, 4, 5, 6, 7]` rotated by 3 becomes `[4, 5, 6, 7, 0, 1, 2]`. A rotation of 0 (or a multiple of the length) leaves the array unchanged.

Given such an array, return the smallest value in it. You are not told how many positions it was rotated.

## Examples

| `nums` | result | why |
| --- | --- | --- |
| `[3, 4, 5, 1, 2]` | `1` | original array was `[1, 2, 3, 4, 5]` |
| `[4, 5, 6, 7, 0, 1, 2]` | `0` | original array was `[0, 1, 2, 4, 5, 6, 7]` |
| `[11, 13, 15, 17]` | `11` | rotated 0 times |

## Constraints

- `1 <= nums.length <= 5_000` in the examples, but the tests also use arrays of 100,000 elements
- All values are distinct
- `-5_000 <= nums[i] <= 5_000` in the examples; larger values appear in the large tests

## Aim for

O(log n) time and O(1) extra space. The large test calls your function many times on a big array, so a linear scan will time out.

## How to run

Edit `solution.ts`, then `npm run submit -- 29` (or `npm run dev -- 29` to re-run on every save).
