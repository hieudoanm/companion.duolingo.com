import { act, renderHook } from '@testing-library/react';
import { useTheme } from '../useTheme';

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = '';
  });

  it('defaults to the dark theme', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('duolingo-dark');
  });

  it('applies theme to document and toggles to light', () => {
    const { result } = renderHook(() => useTheme());

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe('duolingo-light');
    expect(document.documentElement.dataset.theme).toBe('duolingo-light');
    expect(localStorage.getItem('duolingo:theme')).toBe('duolingo-light');
  });

  it('toggles back to dark', () => {
    const { result } = renderHook(() => useTheme());
    act(() => {
      result.current.toggleTheme();
    });
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe('duolingo-dark');
    expect(localStorage.getItem('duolingo:theme')).toBe('duolingo-dark');
  });

  it('restores stored theme on mount', async () => {
    localStorage.setItem('duolingo:theme', 'duolingo-light');
    const { result } = renderHook(() => useTheme());
    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current.theme).toBe('duolingo-light');
    expect(document.documentElement.dataset.theme).toBe('duolingo-light');
  });
});
