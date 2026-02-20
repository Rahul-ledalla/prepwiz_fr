import { useEffect, useMemo, useState } from "react";
import { debounce, throttle } from "../utils/rateLimit";

export function useDebouncedValue(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  const setValueDebounced = useMemo(
    () => debounce(setDebouncedValue, delay),
    [delay]
  );

  useEffect(() => {
    setValueDebounced(value);
    return () => setValueDebounced.cancel();
  }, [value, setValueDebounced]);

  return debouncedValue;
}

export function useThrottledValue(value, delay = 300) {
  const [throttledValue, setThrottledValue] = useState(value);

  const setValueThrottled = useMemo(
    () => throttle(setThrottledValue, delay),
    [delay]
  );

  useEffect(() => {
    setValueThrottled(value);
    return () => setValueThrottled.cancel();
  }, [value, setValueThrottled]);

  return throttledValue;
}
