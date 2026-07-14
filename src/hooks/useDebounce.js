import { useEffect, useState } from 'react';

/**
 * Menunda update sebuah value sampai user berhenti mengetik selama `delay` ms.
 * Mencegah re-filter list produk di setiap ketukan keyboard (anti lemot).
 */
export default function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
