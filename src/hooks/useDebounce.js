import { useState, useEffect } from "react";

/**
 * useDebounce: returns `value` only after it has stopped changing for `delay` ms.
 *
 * How it works:
 * 1. Every time `value` changes, the effect starts a timer.
 * 2. If `value` changes again before the timer ends, the cleanup function
 *    clears the old timer, so the old update never happens.
 * 3. When the user finally pauses for `delay` ms, the timer fires and
 *    `debouncedValue` is updated.
 */
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // cleanup runs before the next effect
  }, [value, delay]);

  return debouncedValue;
}
