import { describe, expect, it } from 'vitest';
import { fieldsReducer } from '../src/builder/fieldsReducer';

const a = { id: 'a', label: 'A' };
const b = { id: 'b', label: 'B' };
const c = { id: 'c', label: 'C' };

describe('fieldsReducer', () => {
  it('adds, updates and removes fields without changing the old array', () => {
    const start = [a];
    const added = fieldsReducer(start, { type: 'add', field: b });
    expect(added.map((f) => f.id)).toEqual(['a', 'b']);
    expect(start).toEqual([a]); // untouched

    const updated = fieldsReducer(added, { type: 'update', id: 'b', changes: { label: 'Email' } });
    expect(updated[1].label).toBe('Email');

    expect(fieldsReducer(updated, { type: 'remove', id: 'a' }).map((f) => f.id)).toEqual(['b']);
  });

  it('moves a field up or down, and ignores moves past either end', () => {
    const list = [a, b, c];
    expect(fieldsReducer(list, { type: 'move', id: 'c', direction: -1 }).map((f) => f.id)).toEqual(['a', 'c', 'b']);
    expect(fieldsReducer(list, { type: 'move', id: 'a', direction: -1 })).toBe(list);
  });
});
