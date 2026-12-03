import { useState } from 'react';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { useToast } from '../components/Toast';
import { useStoredReducer } from '../hooks/useStoredReducer';
import FieldEditor from './FieldEditor';
import FormPreview from './FormPreview';
import { createField, EXAMPLE_FIELDS, FIELD_TYPES, toSchema } from './fields';
import { fieldsReducer } from './fieldsReducer';
import styles from './Builder.module.css';

export default function Builder() {
  const [fields, dispatch] = useStoredReducer(fieldsReducer, 'formforge.fields', EXAMPLE_FIELDS);
  const [selectedId, setSelectedId] = useState(fields[0]?.id ?? null);
  const [exportOpen, setExportOpen] = useState(false);
  const toast = useToast();

  const selected = fields.find((field) => field.id === selectedId);
  const schemaJson = JSON.stringify(toSchema(fields), null, 2);

  function add(fieldType) {
    // Create the field here (not in the reducer) so we know its id and can select it.
    const field = createField(fieldType);
    dispatch({ type: 'add', field });
    setSelectedId(field.id);
    toast('Field added', 'success');
  }

  function remove(field) {
    dispatch({ type: 'remove', id: field.id });
    if (selectedId === field.id) setSelectedId(null);
    toast(`Removed “${field.label}”`, 'info');
  }

  async function copySchema() {
    try {
      await navigator.clipboard.writeText(schemaJson);
      toast('JSON copied', 'success');
    } catch {
      toast('Copy failed. Select the text and copy it.', 'error');
    }
  }

  return (
    <div className={styles.layout}>
      <section className={styles.palette} aria-labelledby="palette-heading">
        <h2 id="palette-heading" className={styles.columnTitle}>Add a field</h2>
        {FIELD_TYPES.map(({ type, label, icon }) => (
          <button key={type} type="button" className={styles.paletteItem} onClick={() => add(type)}>
            <span className={styles.paletteIcon} aria-hidden="true">{icon}</span>
            {label}
          </button>
        ))}
        <Button variant="secondary" size="sm" onClick={() => dispatch({ type: 'reset' })}>
          Reset to example
        </Button>
      </section>

      <section className={styles.fieldsColumn} aria-labelledby="fields-heading">
        <div className={styles.columnHeader}>
          <h2 id="fields-heading" className={styles.columnTitle}>Your form ({fields.length} fields)</h2>
          <Button variant="secondary" size="sm" onClick={() => setExportOpen(true)} disabled={fields.length === 0}>
            Export JSON
          </Button>
        </div>

        <ol className={styles.fieldList}>
          {fields.map((field, index) => (
            <li key={field.id} className={`${styles.fieldItem} ${field.id === selectedId ? styles.selected : ''}`}>
              <button
                type="button"
                className={styles.fieldMain}
                onClick={() => setSelectedId(field.id)}
                aria-pressed={field.id === selectedId}
              >
                <span className={styles.fieldLabel}>{field.label || 'Untitled'}</span>
                <span className={styles.fieldMeta}>
                  {FIELD_TYPES.find((t) => t.type === field.type)?.label}
                  {field.required && <span className={styles.requiredBadge}>required</span>}
                </span>
              </button>
              <div className={styles.fieldActions}>
                <button type="button" onClick={() => dispatch({ type: 'move', id: field.id, direction: -1 })} disabled={index === 0} aria-label={`Move ${field.label} up`}>↑</button>
                <button type="button" onClick={() => dispatch({ type: 'move', id: field.id, direction: 1 })} disabled={index === fields.length - 1} aria-label={`Move ${field.label} down`}>↓</button>
                <button type="button" onClick={() => remove(field)} aria-label={`Delete ${field.label}`} className={styles.deleteButton}>✕</button>
              </div>
            </li>
          ))}
        </ol>

        {selected && <FieldEditor field={selected} dispatch={dispatch} />}
      </section>

      <section className={styles.previewColumn} aria-labelledby="preview-heading">
        <h2 id="preview-heading" className={styles.columnTitle}>Live preview</h2>
        <FormPreview fields={fields} />
      </section>

      <Modal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title="Your form as JSON"
        footer={
          <>
            <Button variant="secondary" onClick={() => setExportOpen(false)}>Close</Button>
            <Button onClick={copySchema}>Copy JSON</Button>
          </>
        }
      >
        <p>Save this to rebuild the same form later, or send it to a backend.</p>
        <pre className={styles.json}>{schemaJson}</pre>
      </Modal>
    </div>
  );
}
