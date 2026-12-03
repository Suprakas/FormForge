import { useState } from 'react';
import Button from '../components/Button';
import Modal from '../components/Modal';
import TextField from '../components/TextField';
import { useToast } from '../components/Toast';
import { parseOptions } from './fields';
import { validateField, validateForm } from './validate';
import styles from './Builder.module.css';

/**
 * The real, working form, built from the field list with the kit's own components.
 * - Errors show after submit, then update as the user fixes each field.
 * - On a failed submit, focus jumps to the first invalid field.
 */
export default function FormPreview({ fields }) {
  const toast = useToast();
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  function handleChange(field, value) {
    setValues((v) => ({ ...v, [field.id]: value }));
    // Once a field has an error, re-check it as the user types so it clears straight away.
    if (errors[field.id]) {
      setErrors((e) => ({ ...e, [field.id]: validateField(field, value) }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateForm(fields, values);
    setErrors(found);

    const invalidIds = Object.keys(found);
    if (invalidIds.length > 0) {
      document.getElementById(`preview-${invalidIds[0]}`)?.focus();
      toast(`Fix ${invalidIds.length} field${invalidIds.length > 1 ? 's' : ''} before submitting`, 'error');
      return;
    }

    const result = Object.fromEntries(fields.map((f) => [f.label, values[f.id] ?? '']));
    setSubmitted(result);
    toast('Form submitted', 'success');
  }

  function reset() {
    setValues({});
    setErrors({});
  }

  return (
    <form className={styles.preview} onSubmit={handleSubmit} noValidate aria-label="Form preview">
      {fields.length === 0 && <p className={styles.empty}>Add a field to see the form here.</p>}

      {fields.map((field) => (
        <TextField
          key={field.id}
          id={`preview-${field.id}`}
          label={field.label || 'Untitled'}
          required={field.required}
          type={field.type === 'select' ? undefined : field.type}
          options={field.type === 'select' ? parseOptions(field.options) : undefined}
          value={values[field.id] ?? ''}
          onChange={(e) => handleChange(field, e.target.value)}
          error={errors[field.id]}
        />
      ))}

      {fields.length > 0 && (
        <div className={styles.previewActions}>
          <Button type="submit">Submit</Button>
          <Button variant="secondary" onClick={reset}>
            Clear
          </Button>
        </div>
      )}

      <Modal
        open={submitted !== null}
        onClose={() => setSubmitted(null)}
        title="Form submitted"
        footer={<Button onClick={() => setSubmitted(null)}>Done</Button>}
      >
        <p>This is the data the form would send:</p>
        <pre className={styles.json}>{JSON.stringify(submitted, null, 2)}</pre>
      </Modal>
    </form>
  );
}
