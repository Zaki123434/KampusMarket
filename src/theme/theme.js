// Design tokens terpusat, diambil dari referensi desain (nuansa krem hangat +
// hijau olive). Semua komponen & screen sebaiknya import dari sini supaya
// tampilan konsisten dan mudah diubah di satu tempat.

export const colors = {
  background: '#F7F3EC', // krem hangat, latar utama
  surface: '#FFFFFF', // kartu/putih
  surfaceMuted: '#F1ECE1', // abu-abu krem untuk input/pill non-aktif
  border: '#E7E1D3',

  textPrimary: '#2B2B22',
  textSecondary: '#8A8574',
  textMuted: '#B4AF9F',

  primary: '#4B5240', // hijau olive gelap - tombol utama, nav aktif
  primaryDark: '#373C2E',
  onPrimary: '#FFFFFF',

  accent: '#A9C49E', // hijau sage - badge, size/chip aktif
  accentSoft: '#E3EEDD',

  danger: '#C0392B',
  dangerSoft: '#FBE7E4',

  overlay: 'rgba(20, 20, 15, 0.45)',
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const typography = {
  brand: { fontSize: 26, fontWeight: '800', color: colors.primary },
  h1: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
  h2: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  body: { fontSize: 14, fontWeight: '400', color: colors.textPrimary },
  caption: { fontSize: 12, fontWeight: '500', color: colors.textSecondary },
};

export default { colors, radius, spacing, typography };