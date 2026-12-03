import { describe, expect, it } from 'vitest';
import { validateField, validateForm } from '../src/builder/validate';

const field = (overrides) => ({ id: 'f', label: 'Field', type: 'text', required: false, min: '', max: '', ...overrides });

describe('validateField', () => {
  it('requires a value only when the field is required', () => {
    expect(validateField(field({ required: true, label: 'Name' }), '  ')).toBe('Name is required');
    expect(validateField(field({ required: false }), '')).toBeNull();
  });

  it('checks the email format', () => {
    const email = field({ type: 'email' });
    expect(validateField(email, 'suprakash@')).toMatch(/valid email/);
    expect(validateField(email, 'suprakash@example.com')).toBeNull();
  });

  it('checks numbers against min and max', () => {
    const years = field({ type: 'number', min: '0', max: '40' });
    expect(validateField(years, 'abc')).toBe('Enter a number');
    expect(validateField(years, '-1')).toBe('Must be at least 0');
    expect(validateField(years, '41')).toBe('Must be 40 or less');
    expect(validateField(years, '5')).toBeNull();
  });
});

describe('validateForm', () => {
  it('returns errors only for the invalid fields', () => {
    const fields = [field({ id: 'name', label: 'Name', required: true }), field({ id: 'city', label: 'City' })];
    expect(validateForm(fields, { name: '', city: '' })).toEqual({ name: 'Name is required' });
    expect(validateForm(fields, { name: 'Suprakash' })).toEqual({});
  });
});
