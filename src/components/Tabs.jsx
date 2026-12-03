import { useId, useRef, useState } from 'react';
import styles from './Tabs.module.css';

/**
 * Accessible tabs (the WAI-ARIA tabs pattern).
 * - Only the selected tab is in the Tab order (tabIndex 0); the rest are -1.
 *   This is called a "roving tabindex".
 * - ← / → move between tabs (wrapping around); Home / End jump to the ends.
 * - Each tab is linked to its panel with aria-controls / aria-labelledby.
 *
 * items: [{ id, label, panel }]
 */
export default function Tabs({ items, label, defaultId }) {
  const [selectedId, setSelectedId] = useState(defaultId ?? items[0].id);
  const tabRefs = useRef({});
  const baseId = useId();

  function select(index) {
    const item = items[(index + items.length) % items.length];
    setSelectedId(item.id);
    tabRefs.current[item.id]?.focus();
  }

  function handleKeyDown(event) {
    const current = items.findIndex((item) => item.id === selectedId);
    const keys = {
      ArrowRight: current + 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: items.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key]);
    }
  }

  return (
    <div className={styles.tabs}>
      <div role="tablist" aria-label={label} className={styles.list} onKeyDown={handleKeyDown}>
        {items.map((item) => {
          const selected = item.id === selectedId;
          return (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[item.id] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={styles.tab}
              onClick={() => setSelectedId(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={item.id !== selectedId}
          tabIndex={0}
          className={styles.panel}
        >
          {item.id === selectedId && item.panel}
        </div>
      ))}
    </div>
  );
}
