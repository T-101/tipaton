import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

// Canvas drawing is covered by the production build; jsdom has no canvas renderer.
vi.mock('react-snowfall', () => ({ default: () => null }));
vi.mock('react-chartjs-2', () => ({ Line: () => <canvas aria-label="Visitor chart" /> }));

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 0, 10, 12));
  window.history.replaceState({}, '', '/');
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test('renders the January tracker, ticks the countdown, and cleans up the timer', () => {
  const { unmount } = render(<App />);
  expect(screen.getByText('Tipaton Tammikuu 2026')).toBeInTheDocument();
  expect(screen.getByText('Päivä 10/31')).toBeInTheDocument();
  const secondsCell = screen.getByText('sekuntia').previousElementSibling;
  const remaining = Number(secondsCell.textContent);
  act(() => vi.advanceTimersByTime(1000));
  expect(Number(secondsCell.textContent)).toBe(remaining - 1);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

test('preserves the custom start query parameter', () => {
  window.history.replaceState({}, '', '/?start=7');
  render(<App />);
  expect(screen.getByText('Melkein Tipaton Tammikuu 2026')).toBeInTheDocument();
  expect(screen.getByText('Päivä 3/31')).toBeInTheDocument();
});

test('renders the completed state after January', () => {
  vi.setSystemTime(new Date(2026, 1, 10, 12));
  render(<App />);
  expect(screen.getByText('Saa ottaa!')).toBeInTheDocument();
  expect(screen.getByText('Ohi on')).toBeInTheDocument();
});

test('loads statistics and toggles the statistics panel', async () => {
  fetch.mockResolvedValue({ json: async () => ({
    month: { results: [{ date: '2026-01-10', pageviews: 3, visitors: 2, visits: 2 }] },
    alltime: { results: { pageviews: { value: 30 }, visitors: { value: 20 }, visits: { value: 25 } } },
  }) });
  await act(async () => { render(<App />); });
  expect(fetch).toHaveBeenCalledWith('https://saako.ottaa.biss.ee/stats');
  const toggle = screen.getByRole('button', { name: 'Katso käyttäjätilastoja' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getByText('Sivulatauksia: 30')).not.toBeVisible();
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('Sivulatauksia: 30')).toBeVisible();
  fireEvent.click(toggle);
  expect(screen.getByText('Sivulatauksia: 30')).not.toBeVisible();
});
