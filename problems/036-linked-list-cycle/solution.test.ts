import { describe, expect, it } from 'vitest';
import { ListNode, listFromArray } from '../../lib/structures';
import { expectFast } from '../../lib/testing';
import { hasCycle } from './solution';

/** Builds a list and links the tail to the node at index `pos` (-1 for no cycle). */
function build(values: number[], pos: number): ListNode | null {
  const head = listFromArray(values);
  if (!head || pos < 0) return head;
  let target: ListNode = head;
  for (let i = 0; i < pos; i++) target = target.next as ListNode;
  let tail: ListNode = head;
  while (tail.next) tail = tail.next;
  tail.next = target;
  return head;
}

describe('hasCycle', () => {
  it('detects a cycle that returns to the middle of the list', () => {
    expect(hasCycle(build([3, 2, 0, -4], 1))).toBe(true);
  });

  it('detects a two-node cycle back to the head', () => {
    expect(hasCycle(build([1, 2], 0))).toBe(true);
  });

  it('returns false for a single node with no cycle', () => {
    expect(hasCycle(build([1], -1))).toBe(false);
  });

  it('returns false for an empty list', () => {
    expect(hasCycle(null)).toBe(false);
  });

  it('detects a single node that points to itself', () => {
    expect(hasCycle(build([7], 0))).toBe(true);
  });

  it('returns false for a longer list that ends normally', () => {
    expect(hasCycle(build([1, 2, 3, 4, 5, 6], -1))).toBe(false);
  });

  it('detects a cycle that returns to the last node', () => {
    expect(hasCycle(build([1, 2, 3, 4], 3))).toBe(true);
  });

  it('does not confuse repeated values with a cycle', () => {
    expect(hasCycle(build([5, 5, 5, 5, 5], -1))).toBe(false);
    expect(hasCycle(build([5, 5, 5, 5, 5], 2))).toBe(true);
  });

  it('handles a large list without a cycle quickly', () => {
    const values = Array.from({ length: 100_000 }, (_, i) => i % 7);
    const head = build(values, -1);
    expectFast(() => expect(hasCycle(head)).toBe(false), 200);
  });

  it('handles a large list with a cycle back to the head quickly', () => {
    const values = Array.from({ length: 100_000 }, (_, i) => i);
    const head = build(values, 0);
    expectFast(() => expect(hasCycle(head)).toBe(true), 200);
  });

  it('handles a large list with a cycle near the end quickly', () => {
    const values = Array.from({ length: 100_000 }, (_, i) => i);
    const head = build(values, 99_990);
    expectFast(() => expect(hasCycle(head)).toBe(true), 200);
  });
});
