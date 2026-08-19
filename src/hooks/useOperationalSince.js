import { useMemo } from 'react';

export function useOperationalSince() {
  return useMemo(() => {
    const start = new Date(2022, 0, 1);
    const now = new Date();
    const days = Math.floor((now - start) / 86400000);
    const years = Math.floor(days / 365);
    const remainder = days % 365;
    return `Operational since Jan 2022 · ${years}y ${remainder}d`;
  }, []);
}
