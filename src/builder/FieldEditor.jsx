import TextField from '../components/TextField';
import styles from './Builder.module.css';

/** Settings for the selected field. Every change is dispatched to the reducer. */
export default function FieldEditor({ field, dispatch }) {
  const update = (changes) => dispatch({ type: 'update', id: field.id, changes });

  return (
    <div className={styles.editor}>
      <h3 className={styles.editorTitle}>Edit “{field.label || 'Untitled'}”</h3>

      <TextField label="Label" value={field.label} onChange={(e) => update({ label: e.target.value })} />

      {field.type === 'select' && (
        <TextField
          label="Options"
          hint="Separate options with commas"
          value={field.options}
          onChange={(e) => update({ options: e.target.value })}
        />
      )}

      {field.type === 'number' && (
        <div className={styles.twoCols}>
          <TextField label="Minimum" type="number" value={field.min} onChange={(e) => update({ min: e.target.value })} />
          <TextField label="Maximum" type="number" value={field.max} onChange={(e) => update({ max: e.target.value })} />
        </div>
      )}

      <label className={styles.checkbox}>
        <input type="checkbox" checked={field.required} onChange={(e) => update({ required: e.target.checked })} />
        Required field
      </label>
    </div>
  );
}
