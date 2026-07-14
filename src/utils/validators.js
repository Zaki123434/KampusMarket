// Kumpulan fungsi validasi form (dipakai di Login & Register)

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(name) {
  if (!name || !name.trim()) return 'Nama tidak boleh kosong';
  if (name.trim().length < 3) return 'Nama minimal 3 karakter';
  return null;
}

export function validateEmail(email) {
  if (!email || !email.trim()) return 'Email tidak boleh kosong';
  if (!EMAIL_REGEX.test(email.trim())) return 'Format email tidak valid';
  return null;
}

export function validateUsername(username) {
  if (!username || !username.trim()) return 'Username tidak boleh kosong';
  if (username.trim().length < 3) return 'Username minimal 3 karakter';
  return null;
}

/**
 * Validasi field identitas Login yang fleksibel: mendukung username biasa
 * (mis. "emilys") ATAU format email (mis. "user@kampus.ac.id"). Jika input
 * mengandung '@', divalidasi sebagai format email; jika tidak, divalidasi
 * sebagai username.
 */
export function validateLoginIdentifier(value) {
  if (!value || !value.trim()) return 'Username/Email tidak boleh kosong';
  const trimmed = value.trim();
  if (trimmed.includes('@')) {
    if (!EMAIL_REGEX.test(trimmed)) return 'Format email tidak valid';
    return null;
  }
  return validateUsername(trimmed);
}

export function validatePassword(password) {
  if (!password) return 'Password tidak boleh kosong';
  if (password.length < 6) return 'Password minimal 6 karakter';
  return null;
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return 'Konfirmasi password tidak boleh kosong';
  if (password !== confirmPassword) return 'Konfirmasi password tidak sama';
  return null;
}

/**
 * Validasi form Login. Mengembalikan object error per-field (null jika valid).
 */
export function validateLoginForm({ username, password }) {
  return {
    username: validateLoginIdentifier(username),
    password: validatePassword(password),
  };
}

/**
 * Validasi form Register. Mengembalikan object error per-field (null jika valid).
 */
export function validateRegisterForm({ name, email, password, confirmPassword }) {
  return {
    name: validateName(name),
    email: validateEmail(email),
    password: validatePassword(password),
    confirmPassword: validateConfirmPassword(password, confirmPassword),
  };
}

export function isFormValid(errors) {
  return Object.values(errors).every((err) => !err);
}