import { useState, useCallback } from 'react';

/**
 * Custom hook for toggling boolean states
 * @param {boolean} initialValue - Initial toggle state
 * @returns {[boolean, Function, Function, Function]} - [state, toggle, setTrue, setFalse]
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);

  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  return [value, toggle, setTrue, setFalse];
}
