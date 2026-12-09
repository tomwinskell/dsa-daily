import { describe, expect, it } from 'vitest';
import { ListNode, listFromArray, listToArray } from '../../lib/structures';
import { expectFast, seededRandom } from '../../lib/testing';
import { mergeTwoLists } from './solution';

const run = (a: number[], b: number[]) => listToArray(mergeTwoLists(listFromArray(a), listFromArray(b)));

describe('mergeTwoLists', () => {
  it('merges two interleaving lists', () => {
    expect(run([1, 3, 5], [2, 4, 6])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('returns null when both lists are empty', () => {
    expect(mergeTwoLists(null, null)).toBeNull();
  });

  it('returns the second list when the first is empty', () => {
    expect(run([], [0])).toEqual([0]);
  });

  it('returns the first list when the second is empty', () => {
    expect(run([4, 5, 6], [])).toEqual([4, 5, 6]);
  });

  it('handles lists where every value of one comes before the other', () => {
    expect(run([1, 2, 3], [10, 20])).toEqual([1, 2, 3, 10, 20]);
    expect(run([10, 20], [1, 2, 3])).toEqual([1, 2, 3, 10, 20]);
  });

  it('keeps duplicates from both lists', () => {
    expect(run([1, 1, 2], [1, 2, 2])).toEqual([1, 1, 1, 2, 2, 2]);
  });

  it('handles negative values and zero', () => {
    expect(run([-10, -3, 0], [-5, -3, 7])).toEqual([-10, -5, -3, -3, 0, 7]);
  });

  it('handles lists of different lengths', () => {
    expect(run([5], [1, 2, 3, 4, 6, 7, 8])).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it('reuses the original nodes rather than building new ones', () => {
    const a = listFromArray([1, 4]) as ListNode;
    const b = listFromArray([2, 3]) as ListNode;
    const nodes = new Set<ListNode>([a, a.next as ListNode, b, b.next as ListNode]);
    let node = mergeTwoLists(a, b);
    let count = 0;
    while (node) {
      expect(nodes.has(node)).toBe(true);
      count++;
      node = node.next;
    }
    expect(count).toBe(4);
  });

  it('terminates the merged list with null', () => {
    let node = mergeTwoLists(listFromArray([1, 3]), listFromArray([2]));
    while (node && node.next) node = node.next;
    expect(node?.val).toBe(3);
    expect(node?.next).toBeNull();
  });

  it('merges two large lists quickly', () => {
    const rand = seededRandom(35);
    const make = (n: number) =>
      Array.from({ length: n }, () => Math.floor(rand() * 200_001) - 100_000).sort((x, y) => x - y);
    const a = make(50_000);
    const b = make(50_000);
    const expected = [...a, ...b].sort((x, y) => x - y);
    const l1 = listFromArray(a);
    const l2 = listFromArray(b);
    const result = expectFast(() => mergeTwoLists(l1, l2), 500);
    expect(listToArray(result)).toEqual(expected);
  });
});
