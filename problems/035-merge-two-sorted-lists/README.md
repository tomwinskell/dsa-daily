# 35. Merge Two Sorted Lists

**Easy** · Linked List · [LeetCode](https://leetcode.com/problems/merge-two-sorted-lists/)

You are given the heads of two singly linked lists, each already sorted in non-decreasing order. Combine them into a
single sorted list by splicing together the existing nodes, and return the head of the merged list. Either input may be
empty.

## Examples

| `list1`     | `list2`     | Result              |
| ----------- | ----------- | ------------------- |
| `[1,3,5]`   | `[2,4,6]`   | `[1,2,3,4,5,6]`    |
| `[]`        | `[]`        | `[]`                |
| `[]`        | `[0]`       | `[0]`               |

## Constraints

- Each list has between `0` and `50,000` nodes (the tests go well beyond the usual small limits).
- `-100000 <= Node.val <= 100000`
- Both lists are sorted in non-decreasing order.

## Aim for

Time proportional to the total number of nodes, and constant extra space beyond the result.

## How to run

```
npm run submit -- 35
```
