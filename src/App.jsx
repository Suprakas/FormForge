import Tabs from './components/Tabs';
import { ToastProvider } from './components/Toast';
import Builder from './builder/Builder';
import Gallery from './gallery/Gallery';
import styles from './App.module.css';

export default function App() {
  return (
    <ToastProvider>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brand}>
            <span className={styles.logo} aria-hidden="true">F</span>
            <div>
              <h1 className={styles.title}>FormForge</h1>
              <p className={styles.tagline}>Accessible components, and a form builder made from them.</p>
            </div>
          </div>
          <a className={styles.github} href="https://github.com/Suprakas/formforge" target="_blank" rel="noreferrer">
            View source ↗
          </a>
        </div>
      </header>

      <main className={styles.main}>
        {/* The app's own navigation uses the kit's Tabs component. */}
        <Tabs
          label="Sections"
          items={[
            { id: 'builder', label: 'Form builder', panel: <Builder /> },
            { id: 'components', label: 'Components', panel: <Gallery /> },
          ]}
        />
      </main>

      <footer className={styles.footer}>
        Built by <strong>Suprakash Ballav</strong> with React 19 and CSS Modules. No UI library.
      </footer>
    </ToastProvider>
  );
}
