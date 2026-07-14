import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WishlistContext = createContext(null);
const STORAGE_KEY = '@kampusmarket_wishlist';

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setItems(JSON.parse(stored));
      } catch (e) {
        // abaikan, mulai dengan wishlist kosong
      } finally {
        setIsReady(true);
      }
    })();
  }, []);

  const persist = async (next) => {
    setItems(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      // gagal menyimpan tidak menghentikan app, hanya tidak persist
    }
  };

  const isInWishlist = (productId) => items.some((it) => it.id === productId);

  const toggleWishlist = (product) => {
    const exists = isInWishlist(product.id);
    const next = exists
      ? items.filter((it) => it.id !== product.id)
      : [...items, product];
    persist(next);
  };

  const removeFromWishlist = (productId) => {
    persist(items.filter((it) => it.id !== productId));
  };

  return (
    <WishlistContext.Provider
      value={{ items, isReady, isInWishlist, toggleWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist harus dipakai di dalam <WishlistProvider>');
  return ctx;
}
