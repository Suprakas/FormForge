import styles from './Button.module.css';

/**
 * A button with three looks: primary, secondary and danger.
 * `type="button"` by default, so it never submits a form by accident;
 * pass type="submit" when it should.
 */
export default function Button({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
      {...props}
    />
  );
}
