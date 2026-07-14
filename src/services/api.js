// Layer networking terpusat. Semua pemanggilan API DummyJSON lewat sini
// supaya screen/komponen tidak perlu tahu detail fetch/error handling.

const BASE_URL = 'https://dummyjson.com';

async function request(path, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });

    const data = await res.json();

    if (!res.ok) {
      const message = data?.message || `Request gagal (status ${res.status})`;
      throw new Error(message);
    }

    return data;
  } catch (err) {
    // Menangkap error jaringan (mis. tidak ada internet) maupun error dari server,
    // supaya UI selalu bisa menampilkan pesan yang jelas tanpa membuat app crash.
    if (err.message === 'Network request failed') {
      throw new Error('Tidak ada koneksi internet. Periksa jaringan kamu.');
    }
    throw err;
  }
}

export function fetchProducts({ limit = 100, skip = 0 } = {}) {
  return request(`/products?limit=${limit}&skip=${skip}`);
}

export function fetchProductById(id) {
  return request(`/products/${id}`);
}

export function loginUser({ username, password }) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, expiresInMins: 60 * 24 }),
  });
}

// DummyJSON /users/add hanya mensimulasikan pembuatan user (tidak benar-benar
// tersimpan permanen di server), tapi cukup untuk mensimulasikan alur Register.
export function registerUser({ firstName, email, password }) {
  return request('/users/add', {
    method: 'POST',
    body: JSON.stringify({ firstName, email, password }),
  });
}

export default {
  fetchProducts,
  fetchProductById,
  loginUser,
  registerUser,
};
