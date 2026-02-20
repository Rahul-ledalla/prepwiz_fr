export function debounce(fn, wait = 300) {
  let timeoutId;

  const debounced = (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, wait);
  };

  debounced.cancel = () => {
    clearTimeout(timeoutId);
  };

  return debounced;
}

export function throttle(fn, wait = 300) {
  let lastCall = 0;
  let timeoutId = null;
  let pendingArgs;

  const throttled = (...args) => {
    const now = Date.now();
    const remaining = wait - (now - lastCall);
    pendingArgs = args;

    if (remaining <= 0) {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      lastCall = now;
      fn(...pendingArgs);
      return;
    }

    if (!timeoutId) {
      timeoutId = setTimeout(() => {
        timeoutId = null;
        lastCall = Date.now();
        fn(...pendingArgs);
      }, remaining);
    }
  };

  throttled.cancel = () => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = null;
  };

  return throttled;
}
