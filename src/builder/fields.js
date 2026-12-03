// The field types the builder supports, and helpers to create and describe fields.

export const FIELD_TYPES = [
  { type: 'text', label: 'Text', icon: 'Aa' },
  { type: 'email', label: 'Email', icon: '@' },
  { type: 'number', label: 'Number', icon: '#' },
  { type: 'select', label: 'Dropdown', icon: '▾' },
];

let counter = 0;
const newId = () => `field-${Date.now().toString(36)}-${counter++}`;

export function createField(type) {
  const name = FIELD_TYPES.find((t) => t.type === type)?.label ?? 'Field';
  return {
    id: newId(),
    type,
    label: `${name} field`,
    required: false,
    options: type === 'select' ? 'Option 1, Option 2' : '',
    min: '',
    max: '',
  };
}

// "Frontend, Backend , " -> ["Frontend", "Backend"]
export function parseOptions(text) {
  return text
    .split(',')
    .map((option) => option.trim())
    .filter(Boolean);
}

// The clean, shareable version of the form (what "Export JSON" shows).
export function toSchema(fields) {
  return fields.map(({ label, type, required, options, min, max }) => ({
    label,
    type,
    required,
    ...(type === 'select' && { options: parseOptions(options) }),
    ...(type === 'number' && min !== '' && { min: Number(min) }),
    ...(type === 'number' && max !== '' && { max: Number(max) }),
  }));
}

export const EXAMPLE_FIELDS = [
  { id: 'name', type: 'text', label: 'Full name', required: true, options: '', min: '', max: '' },
  { id: 'email', type: 'email', label: 'Work email', required: true, options: '', min: '', max: '' },
  { id: 'years', type: 'number', label: 'Years of experience', required: false, options: '', min: '0', max: '40' },
  { id: 'role', type: 'select', label: 'Role', required: true, options: 'Frontend, Backend, Full stack', min: '', max: '' },
];
