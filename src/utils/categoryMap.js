// DummyJSON tidak punya kategori "barang bekas mahasiswa" secara native,
// jadi kita mapping kategori asli API -> kategori kustom bertema kampus.
// Ini murni transformasi tampilan; data produk tetap 100% dari API.

const CATEGORY_MAP = {
  smartphones: 'Elektronik',
  laptops: 'Elektronik',
  tablets: 'Elektronik',
  'mobile-accessories': 'Elektronik',
  'automotive': 'Kendaraan',
  motorcycle: 'Kendaraan',
  vehicle: 'Kendaraan',
  furniture: 'Kos & Kamar',
  'home-decoration': 'Kos & Kamar',
  'kitchen-accessories': 'Kos & Kamar',
  'mens-shirts': 'Fashion',
  'mens-shoes': 'Fashion',
  'mens-watches': 'Fashion',
  'womens-dresses': 'Fashion',
  'womens-shoes': 'Fashion',
  'womens-watches': 'Fashion',
  'womens-bags': 'Fashion',
  'womens-jewellery': 'Fashion',
  tops: 'Fashion',
  sunglasses: 'Fashion',
};

export const CUSTOM_CATEGORIES = [
  'Semua',
  'Elektronik',
  'Fashion',
  'Kos & Kamar',
  'Kendaraan',
  'Lainnya',
];

/**
 * Mengubah kategori asli DummyJSON menjadi label kategori bertema kampus.
 * Kategori yang tidak dikenal akan masuk ke "Lainnya".
 */
export function mapToCustomCategory(apiCategory) {
  if (!apiCategory) return 'Lainnya';
  return CATEGORY_MAP[apiCategory] || 'Lainnya';
}
