import { useState } from 'react';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Tabs from '../components/Tabs';
import TextField from '../components/TextField';
import { useToast } from '../components/Toast';
import styles from './Gallery.module.css';

function Card({ title, description, keyboard, children }) {
  return (
    <section className={styles.card} aria-labelledby={`${title}-heading`}>
      <div className={styles.cardHeader}>
        <h2 id={`${title}-heading`} className={styles.cardTitle}>{title}</h2>
        <p className={styles.cardDescription}>{description}</p>
      </div>
      <div className={styles.demo}>{children}</div>
      <ul className={styles.keys} aria-label={`${title} keyboard support`}>
        {keyboard.map(([key, action]) => (
          <li key={key}>
            <kbd>{key}</kbd> {action}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Gallery() {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('suprakash@');
  const toast = useToast();
  const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? undefined : 'Enter a valid email, like name@company.com';

  return (
    <div className={styles.grid}>
      <Card
        title="Button"
        description="Three looks. Defaults to type=&quot;button&quot; so it never submits a form by accident."
        keyboard={[['Tab', 'focus'], ['Enter / Space', 'press']]}
      >
        <div className={styles.row}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Delete</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Card>

      <Card
        title="TextField"
        description="Label, hint and error linked to the input, so screen readers read them together."
        keyboard={[['Tab', 'move between fields'], ['Click label', 'focuses the input']]}
      >
        <TextField label="Work email" required value={email} onChange={(e) => setEmail(e.target.value)} error={emailError} />
        <TextField label="City" hint="Where you're based now" defaultValue="Kolkata" />
      </Card>

      <Card
        title="Modal"
        description="Traps focus inside, closes with Esc or the backdrop, and returns focus to the button that opened it."
        keyboard={[['Esc', 'close'], ['Tab / Shift+Tab', 'cycle inside the dialog']]}
      >
        <Button onClick={() => setModalOpen(true)}>Open modal</Button>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Delete this form?"
          footer={
            <>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => { setModalOpen(false); toast('Form deleted', 'info'); }}>
                Delete
              </Button>
            </>
          }
        >
          <p>Press Tab: focus stays inside this dialog. Press Esc to close it.</p>
        </Modal>
      </Card>

      <Card
        title="Tabs"
        description="Only the selected tab is in the Tab order; arrow keys move between tabs."
        keyboard={[['← / →', 'previous / next tab'], ['Home / End', 'first / last tab']]}
      >
        <Tabs
          label="Example tabs"
          items={[
            { id: 'profile', label: 'Profile', panel: <p className={styles.panelText}>Name, photo and headline.</p> },
            { id: 'skills', label: 'Skills', panel: <p className={styles.panelText}>React, JavaScript, Redux Toolkit.</p> },
            { id: 'projects', label: 'Projects', panel: <p className={styles.panelText}>Relay, SlabWise, RenderLab, FormForge.</p> },
          ]}
        />
      </Card>

      <Card
        title="Toast"
        description="Short messages in an aria-live region, so screen readers announce them. They close after 4 seconds."
        keyboard={[['Tab', 'reach the dismiss button'], ['Enter', 'dismiss']]}
      >
        <div className={styles.row}>
          <Button onClick={() => toast('Profile saved', 'success')}>Success</Button>
          <Button variant="secondary" onClick={() => toast('Something went wrong', 'error')}>Error</Button>
          <Button variant="secondary" onClick={() => toast('New version available', 'info')}>Info</Button>
        </div>
      </Card>
    </div>
  );
}
