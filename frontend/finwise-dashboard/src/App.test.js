import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const originalFetch = global.fetch;

afterEach(() => {
  if (originalFetch === undefined) {
    delete global.fetch;
  } else {
    global.fetch = originalFetch;
  }
});

test('shows the FinWise dashboard and the status returned by the backend', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    json: async () => ({ message: 'FinWise test server online' }),
  });

  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /FinWise Dashboard/i })).toBeInTheDocument();
  expect(await screen.findByText('FinWise test server online')).toBeInTheDocument();
});

test('transaction details can open and close even when the backend is offline', async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error('Offline'));

  render(<App />);

  expect(await screen.findByText(/backend not reachable/i)).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: /transaction details/i })).not.toBeInTheDocument();

  userEvent.click(screen.getByRole('button', { name: /explain this/i }));
  expect(screen.getByRole('heading', { name: /transaction details/i })).toBeInTheDocument();

  userEvent.click(screen.getByRole('button', { name: /close/i }));
  expect(screen.queryByRole('heading', { name: /transaction details/i })).not.toBeInTheDocument();
});
