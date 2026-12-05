# 31. Koko Eating Bananas

**Medium** · Binary Search · [LeetCode](https://leetcode.com/problems/koko-eating-bananas/)

Koko has several piles of bananas, and `piles[i]` is the size of pile `i`. She has `h` hours before the guards return. Each hour she picks one pile and eats up to `k` bananas from it. If the pile has fewer than `k` bananas left, she finishes that pile and does nothing else for the rest of the hour.

Return the smallest integer `k` that lets her finish every pile within `h` hours.

## Examples

| `piles` | `h` | result |
| --- | --- | --- |
| `[3, 6, 7, 11]` | `8` | `4` |
| `[30, 11, 23, 4, 20]` | `5` | `30` |
| `[30, 11, 23, 4, 20]` | `6` | `23` |

## Constraints

- `1 <= piles.length <= 100_000`
- `piles.length <= h <= 1_000_000_000`
- `1 <= piles[i] <= 1_000_000_000`

## Aim for

O(n log m) time, where `m` is the largest pile, and O(1) extra space. The large tests have piles of up to a billion bananas, so trying every speed one by one will time out.

## How to run

Edit `solution.ts`, then `npm run submit -- 31` (or `npm run dev -- 31` to re-run on every save).
