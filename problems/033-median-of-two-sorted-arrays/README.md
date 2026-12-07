# 33. Median of Two Sorted Arrays

**Hard** · Binary Search · [LeetCode](https://leetcode.com/problems/median-of-two-sorted-arrays/)

You are given two arrays of numbers, `nums1` and `nums2`, each already sorted in ascending order. Imagine laying all of their values out in a single sorted list and return the median of that list.

If the combined list has an odd length, the median is the middle value. If it has an even length, the median is the average of the two middle values. Either array may be empty, but not both.

## Examples

| `nums1` | `nums2` | result |
| --- | --- | --- |
| `[1, 3]` | `[2]` | `2` |
| `[1, 2]` | `[3, 4]` | `2.5` |
| `[]` | `[5]` | `5` |

## Constraints

- `0 <= nums1.length, nums2.length <= 5_000_000`
- `1 <= nums1.length + nums2.length`
- `-1_000_000_000 <= nums1[i], nums2[i] <= 1_000_000_000`
- Both arrays are sorted in non-decreasing order.

## Aim for

O(log(min(m, n))) time and O(1) extra space, where `m` and `n` are the array lengths. The large tests use millions of elements and a tight time limit, so anything that touches every element will fail.

## How to run

Edit `solution.ts`, then `npm run submit -- 33` (or `npm run dev -- 33` to re-run on every save).
