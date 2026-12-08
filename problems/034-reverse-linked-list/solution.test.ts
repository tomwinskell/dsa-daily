import { describe, expect, it } from 'vitest';
import { ListNode, listFromArray, listToArray } from '../../lib/structures';
import { expectFast, seededRandom } from '../../lib/testing';
import { reverseList } from './solution';

const run = (values: number[]) => listToArray(reverseList(listFromArray(values)));

describe('reverseList', () => {
  it('reverses a list of four nodes', () => {
    expect(run([1, 2, 3, 4])).toEqual([4, 3, 2, 1]);
  });

  it('reverses a list of two nodes', () => {
    expect(run([10, 20])).toEqual([20, 10]);
  });

  it('returns null for an empty list', () => {
    expect(reverseList(null)).toBeNull();
  });

  it('leaves a single node unchanged', () => {
    expect(run([7])).toEqual([7]);
  });

  it('handles an odd number of nodes', () => {
    expect(run([1, 2, 3, 4, 5])).toEqual([5, 4, 3, 2, 1]);
  });

  it('keeps duplicate values in the right places', () => {
    expect(run([1, 1, 2, 2, 3])).toEqual([3, 2, 2, 1, 1]);
  });

  it('handles negative values and zero', () => {
    expect(run([-5, 0, 5, -1])).toEqual([-1, 5, 0, -5]);
  });

  it('terminates the reversed list with null (no cycle left behind)', () => {
    const head = reverseList(listFromArray([1, 2, 3]));
    let tail = head;
    while (tail && tail.next) tail = tail.next;
    expect(tail?.val).toBe(1);
    expect(tail?.next).toBeNull();
  });

  it('reuses the original nodes rather than building new ones', () => {
    const head = listFromArray([1, 2, 3]) as ListNode;
    const second = head.next as ListNode;
    const third = second.next as ListNode;
    const result = reverseList(head);
    expect(result).toBe(third);
    expect(result?.next).toBe(second);
    expect(second.next).toBe(head);
  });

  it('reverses a maximum-size list quickly', () => {
    const rand = seededRandom(34);
    const values = Array.from({ length: 5000 }, () => Math.floor(rand() * 10001) - 5000);
    const head = listFromArray(values);
    const result = expectFast(() => reverseList(head), 200);
    expect(listToArray(result)).toEqual([...values].reverse());
  });

  it('gives the original order back when reversed twice', () => {
    const values = [3, 1, 4, 1, 5, 9, 2, 6];
    expect(listToArray(reverseList(reverseList(listFromArray(values))))).toEqual(values);
  });
});
