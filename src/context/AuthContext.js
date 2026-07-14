import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser, registerUser } from '../services/api';

const AuthContext = createContext(null);
const STORAGE_KEY = '@kampusmarket_auth_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  // Cek sesi tersimpan saat app dibuka (supaya user tidak perlu login berulang)
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setUser(JSON.parse(stored));
      } catch (e) {
        // gagal baca storage tidak fatal, cukup anggap belum login
      } finally {
        setIsBootstrapping(false);
      }
    })();
  }, []);

  const login = async ({ username, password }) => {
    const data = await loginUser({ username, password });
    const sessionUser = {
      id: data.id,
      username: data.username,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      image: data.image,
      accessToken: data.accessToken,
    };
    setUser(sessionUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
    return sessionUser;
  };

  // Simulasi register: DummyJSON tidak benar-benar menyimpan user baru secara
  // permanen, jadi setelah "berhasil" kita arahkan user untuk login memakai
  // akun demo (lihat catatan di LoginScreen).
  const register = async ({ name, email, password }) => {
    const data = await registerUser({ firstName: name, email, password });
    return data;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isBootstrapping, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  return ctx;
}
