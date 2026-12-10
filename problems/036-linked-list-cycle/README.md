# 36. Linked List Cycle

**Easy** · Linked List · [LeetCode](https://leetcode.com/problems/linked-list-cycle/)

You are given the head of a singly linked list. The last node's `next` pointer may point back to an earlier node in the
list instead of being `null`, which makes the list loop forever. Return `true` if the list contains such a loop and
`false` if it ends normally. An empty list has no loop.

The tests build the loop for you, so you only receive the head node.

## Examples

| List                         | Last node links back to | Result  |
| ---------------------------- | ----------------------- | ------- |
| `[3,2,0,-4]`                 | the node holding `2`    | `true`  |
| `[1,2]`                      | the node holding `1`    | `true`  |
| `[1]`                        | nothing (`null`)        | `false` |

## Constraints

- The list has between `0` and `100,000` nodes (the tests go well beyond the usual small limits).
- `-100000 <= Node.val <= 100000`
- Node values may repeat, so don't identify nodes by value.

## Aim for

Time proportional to the number of nodes, and constant extra space.

## How to run

```
npm run submit -- 36
```
