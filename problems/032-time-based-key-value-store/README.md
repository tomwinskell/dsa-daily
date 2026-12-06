# 32. Time Based Key-Value Store

**Medium** · Binary Search · [LeetCode](https://leetcode.com/problems/time-based-key-value-store/)

Design a class `TimeMap` that stores string values under string keys, remembering when each value was written. It supports two operations:

- `set(key, value, timestamp)` records that `key` holds `value` as of `timestamp`.
- `get(key, timestamp)` returns the value stored for `key` at the latest timestamp that is less than or equal to the given `timestamp`. If the key has no such entry, return the empty string `''`.

Calls to `set` for the same key always use strictly increasing timestamps.

## Examples

| Call | Result |
| --- | --- |
| `set('a', 'x', 1)` | |
| `get('a', 1)` | `'x'` |
| `get('a', 3)` | `'x'` |
| `set('a', 'y', 4)` | |
| `get('a', 4)` | `'y'` |
| `get('a', 5)` | `'y'` |
| `get('a', 0)` | `''` |
| `get('b', 9)` | `''` |

## Constraints

- `1 <= key.length, value.length <= 100`
- `1 <= timestamp <= 10_000_000`
- Timestamps passed to `set` for a given key are strictly increasing.
- Up to 200,000 calls in total.

## Aim for

`set` in O(1) and `get` in O(log n), where `n` is the number of values stored for that key. The large tests make many `get` calls against a key with a long history, so scanning the whole history on every call will time out.

## How to run

Edit `solution.ts`, then `npm run submit -- 32` (or `npm run dev -- 32` to re-run on every save).
