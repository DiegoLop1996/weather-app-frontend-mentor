import { expect, test, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Button from './Button';

test('renders button with text', () => {
  render(<Button text="Click me" />);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});

test('does not call onClick when the button is not clicked', () => {
  const handleClick = vi.fn();
  render(<Button text="Click me" onClick={handleClick} />);

  expect(handleClick).not.toHaveBeenCalled();
});

test('calls onClick when the button is clicked', () => {
  const handleClick = vi.fn();
  render(<Button text="Click me" onClick={handleClick} />);

  fireEvent.click(screen.getByText('Click me'));

  expect(handleClick).toHaveBeenCalledTimes(1);
});
