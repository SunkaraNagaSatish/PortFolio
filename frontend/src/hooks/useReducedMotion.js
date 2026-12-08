import { useMemo } from 'react';

export function useReducedMotion() {
  return useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
}
