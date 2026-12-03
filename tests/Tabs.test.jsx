import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Tabs from '../src/components/Tabs';

const items = [
  { id: 'one', label: 'One', panel: <p>First panel</p> },
  { id: 'two', label: 'Two', panel: <p>Second panel</p> },
  { id: 'three', label: 'Three', panel: <p>Third panel</p> },
];

describe('Tabs', () => {
  it('moves between tabs with arrow keys, wrapping around, and shows the right panel', async () => {
    const user = userEvent.setup();
    render(<Tabs label="Example" items={items} />);

    const one = screen.getByRole('tab', { name: 'One' });
    expect(one).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('tabindex', '-1'); // roving tabindex

    await user.click(one);
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveFocus();
    expect(screen.getByText('Second panel')).toBeVisible();

    await user.keyboard('{ArrowLeft}{ArrowLeft}'); // Two -> One -> wraps to Three
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Third panel')).toBeVisible();
  });
});
