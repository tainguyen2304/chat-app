import { useCallback, useRef } from 'react';

export const useStableCallback = <TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => TResult,
): ((...args: TArgs) => TResult) => {
  const fnRef = useRef(fn);
  fnRef.current = fn;

  return useCallback((...args: TArgs) => fnRef.current(...args), []);
};
