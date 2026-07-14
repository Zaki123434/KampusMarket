import { useCallback, useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';
import { mapToCustomCategory } from '../utils/categoryMap';

/**
 * Hook untuk mengambil daftar produk dari DummyJSON dan memetakan
 * kategori aslinya ke kategori bertema kampus.
 * Mengembalikan status eksplisit: 'loading' | 'success' | 'error'.
 */
export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState(null);

  const load = useCallback(async () => {
    setStatus('loading');
    setErrorMessage(null);
    try {
      // limit: 0 artinya ambil SEMUA produk (DummyJSON mendukung ini),
      // bukan cuma 100 pertama - supaya kategori yang produknya ada di
      // urutan belakang (mis. vehicle/kendaraan) tetap ikut termuat.
      const data = await fetchProducts({ limit: 0 });
      const mapped = (data.products || []).map((p) => ({
        ...p,
        customCategory: mapToCustomCategory(p.category),
      }));
      setProducts(mapped);
      setStatus('success');
    } catch (err) {
      setErrorMessage(err.message || 'Gagal memuat produk');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { products, status, errorMessage, reload: load };
}