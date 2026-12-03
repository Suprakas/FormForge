import { useId } from 'react';
import styles from './TextField.module.css';

/**
 * A labelled input (or <select> when `options` is given) with hint and error text.
 * Accessibility:
 * - <label htmlFor> is linked to the input, so clicking the label focuses it
 *   and screen readers read the label.
 * - aria-invalid marks the field as wrong; aria-describedby makes screen
 *   readers read the error (or hint) after the label.
 */
export default function TextField({ label, error, hint, required, options, id, ...inputProps }) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const messageId = `${fieldId}-message`;
  const message = error || hint;

  const shared = {
    id: fieldId,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': message ? messageId : undefined,
    'aria-required': required || undefined,
    className: `${styles.control} ${error ? styles.invalid : ''}`,
    ...inputProps,
  };

  return (
    <div className={styles.field}>
      <label htmlFor={fieldId} className={styles.label}>
        {label}
        {required && <span className={styles.required} aria-hidden="true"> *</span>}
      </label>

      {options ? (
        <select {...shared}>
          <option value="">Choose…</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input {...shared} />
      )}

      {message && (
        <p id={messageId} className={error ? styles.error : styles.hint}>
          {message}
        </p>
      )}
    </div>
  );
}
