import { useEffect, useRef, useCallback } from 'react';

interface UsePollingOptions {
  interval: number; // milliseconds
  enabled?: boolean;
  immediate?: boolean;
}

export function usePolling(
  callback: () => void | Promise<void>,
  options: UsePollingOptions
) {
  const { interval, enabled = true, immediate = true } = options;
  const savedCallback = useRef(callback);
  const intervalId = useRef<NodeJS.Timeout | null>(null);

  // Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  const stop = useCallback(() => {
    if (intervalId.current) {
      clearInterval(intervalId.current);
      intervalId.current = null;
    }
  }, []);

  const start = useCallback(() => {
    stop();
    
    if (enabled) {
      if (immediate) {
        savedCallback.current();
      }
      
      intervalId.current = setInterval(() => {
        savedCallback.current();
      }, interval);
    }
  }, [enabled, immediate, interval, stop]);

  useEffect(() => {
    start();
    return stop;
  }, [start, stop]);

  return { start, stop };
}
