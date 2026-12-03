import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from '../src/components/Modal';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Open</button>
      <Modal open={open} onClose={() => setOpen(false)} title="Confirm" footer={<button type="button">OK</button>}>
        Are you sure?
      </Modal>
    </>
  );
}

describe('Modal', () => {
  it('moves focus inside, traps Tab, closes on Esc and returns focus', async () => {
    const user = userEvent.setup();
    render(<Example />);

    const opener = screen.getByRole('button', { name: 'Open' });
    await user.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Confirm' });
    const close = screen.getByRole('button', { name: 'Close dialog' });
    const ok = screen.getByRole('button', { name: 'OK' });
    expect(dialog).toBeInTheDocument();
    expect(close).toHaveFocus(); // first focusable element

    await user.tab();
    expect(ok).toHaveFocus();
    await user.tab(); // past the last element...
    expect(close).toHaveFocus(); // ...wraps back to the first

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus(); // focus returned
  });
});
