import { EXAMPLE_FIELDS } from './fields';

/**
 * All changes to the list of fields go through this one reducer.
 * Every case returns a NEW array; the old one is never changed.
 */
export function fieldsReducer(fields, action) {
  switch (action.type) {
    case 'add':
      return [...fields, action.field];

    case 'update':
      return fields.map((field) => (field.id === action.id ? { ...field, ...action.changes } : field));

    case 'remove':
      return fields.filter((field) => field.id !== action.id);

    case 'move': {
      // direction: -1 = up, +1 = down
      const from = fields.findIndex((field) => field.id === action.id);
      const to = from + action.direction;
      if (from === -1 || to < 0 || to >= fields.length) return fields;
      const next = [...fields];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    }

    case 'reset':
      return EXAMPLE_FIELDS;

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
