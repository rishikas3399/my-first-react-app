import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('shows welcome message after login click', async () => {
  render(<App />);

  const button = screen.getByText('Login');

  await userEvent.click(button);

  expect(
    screen.getByText('Welcome to Vanguard Prep!')
  ).toBeInTheDocument();
});

test('shows branch practice heading', () => {
  render(<App />);

  expect(
    screen.getByText('My First Git Branch Practice')
  ).toBeInTheDocument();
});