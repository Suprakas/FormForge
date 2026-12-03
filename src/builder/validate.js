// Pure validation functions: no React, so they're easy to test.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns an error message for one field, or null if the value is fine. */
export function validateField(field, rawValue) {
  const value = String(rawValue ?? '').trim();

  if (value === '') {
    return field.required ? `${field.label} is required` : null;
  }

  if (field.type === 'email' && !EMAIL_PATTERN.test(value)) {
    return 'Enter a valid email, like name@company.com';
  }

  if (field.type === 'number') {
    const number = Number(value);
    if (Number.isNaN(number)) return 'Enter a number';
    if (field.min !== '' && number < Number(field.min)) return `Must be at least ${field.min}`;
    if (field.max !== '' && number > Number(field.max)) return `Must be ${field.max} or less`;
  }

  return null;
}

/** Validates every field; returns { fieldId: message } for the ones with errors. */
export function validateForm(fields, values) {
  const errors = {};
  for (const field of fields) {
    const error = validateField(field, values[field.id]);
    if (error) errors[field.id] = error;
  }
  return errors;
}
