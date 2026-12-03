import { useEffect, useReducer } from 'react';

/**
 * useReducer that also saves its state to localStorage, so the form you
 * built is still there after a refresh.
 * - The third argument of useReducer reads the saved value once, on first render.
 * - try/catch: localStorage can be full, blocked or hold broken JSON.
 */
export function useStoredReducer(reducer, key, fallback) {
  const [state, dispatch] = useReducer(reducer, fallback, (initial) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Storage unavailable: the builder still works, it just won't remember.
    }
  }, [key, state]);

  return [state, dispatch];
}
