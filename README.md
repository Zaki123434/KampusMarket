<div align="center">

#  KampusMarket

**Marketplace jual-beli barang bekas mahasiswa**

Dibangun dengan React Native (Expo) — Tugas Praktikum Pemrograman Mobile

![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo%20SDK-54-000020?logo=expo)
![DummyJSON](https://img.shields.io/badge/API-DummyJSON-4B5240)
![License](https://img.shields.io/badge/status-MVP-A9C49E)

</div>

---

##  Daftar Isi

- [Tentang Aplikasi](#-tentang-aplikasi)
- [Tech Stack](#-tech-stack)
- [Cara Menjalankan](#-cara-menjalankan)
- [Akun Demo](#-akun-demo)
- [Struktur Project](#-struktur-project)
- [Konsep & Implementasi](#-konsep--implementasi)
- [Catatan Desain](#-catatan-desain)
- [Known Limitations](#-known-limitations)

---

##  Tentang Aplikasi

**KampusMarket** adalah MVP aplikasi marketplace untuk jual-beli barang bekas antar
mahasiswa. Data produk & simulasi autentikasi diambil dari API publik
[DummyJSON](https://dummyjson.com) — tidak ada backend custom yang dibuat untuk
proyek ini.

Alur pengguna: **Login/Register → Katalog Produk → Detail Produk → Wishlist**,
dengan pencarian, filter kategori, dan status jaringan (loading/berhasil/gagal)
ditangani secara eksplisit di setiap layar.

##  Screenshots

<div align="center">

| Login | Katalog (Home) | Detail Produk | Wishlist |
|---|---|---|---|
| <img src="./assets/screenshots/login.png" width="200"/> | <img src="./assets/screenshots/home.png" width="200"/> | <img src="./assets/screenshots/profile.png" width="200"/> | <img src="./assets/screenshots/wishlist.png" width="200"/> |

</div>

##  Tech Stack

| Bagian | Teknologi |
|---|---|
| Framework | React Native + Expo (SDK 54) |
| Navigasi | React Navigation (Bottom Tabs + Native Stack) |
| State Management | React Hooks + Context API (`useState`, `useMemo`, custom hooks) |
| Networking | `fetch` ke REST API DummyJSON |
| Penyimpanan Lokal | `AsyncStorage` (sesi login & wishlist) |
| Sumber Data | [dummyjson.com/products](https://dummyjson.com/products) |

## 🚀 Cara Menjalankan

```bash
# 1. Install dependency
npm install

# 2. Jalankan Expo
npx expo start
```

Lalu scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `a` untuk
membuka Android Emulator / `i` untuk iOS Simulator.

> ⚠️ **Soal versi SDK:** Project ini menargetkan **Expo SDK 54**. Jika Expo Go di
> HP kamu menampilkan error "project is incompatible... SDK X vs SDK Y", update
> Expo Go ke versi terbaru dari Play Store/App Store, atau jalankan
> `npx expo install --fix` untuk menyesuaikan versi dependency secara otomatis.

##  Akun Demo

DummyJSON menyediakan user dummy untuk testing endpoint `/auth/login`.
Isi kolom **Username atau Email** dengan **username** (bukan email asli):

| Username | Password |
|---|---|
| `emilys` | `emilyspass` |
| `michaelw` | `michaelwpass` |

> **Catatan Register:** Fitur Register memanggil endpoint `/users/add` DummyJSON,
> yang hanya *mensimulasikan* pembuatan akun (respons sukses dikembalikan, tapi
> tidak benar-benar tersimpan permanen di server). Setelah "berhasil daftar",
> tetap gunakan akun demo di atas untuk login — ini keterbatasan API publik,
> bukan bug aplikasi.

##  Struktur Project

```
KampusMarket/
├─ App.js                        # Entry point
└─ src/
   ├─ components/                # AppButton, InputField, ProductCard, SearchBar,
   │                              # CategoryFilter, StatusView, CustomTabBar
   ├─ screens/
   │  ├─ auth/                   # LoginScreen, RegisterScreen
   │  ├─ home/                   # CatalogScreen, ProductDetailScreen
   │  ├─ wishlist/                # WishlistScreen
   │  └─ profile/                # ProfileScreen
   ├─ navigation/                 # AuthStack, HomeStack, WishlistStack,
   │                              # MainTabs, RootNavigator
   ├─ context/                    # AuthContext, WishlistContext (state global)
   ├─ services/                   # api.js — semua request ke DummyJSON
   ├─ hooks/                      # useProducts, useDebounce (custom hooks)
   ├─ utils/                      # validators.js, categoryMap.js
   └─ theme/                      # theme.js — design tokens (warna, spacing, dll)
```

##  Konsep & Implementasi

Pemetaan tiap ketentuan wajib praktikum ke implementasi nyata di kode:

<details>
<summary><strong>1. Layout (Flexbox)</strong></summary>

<br>

Semua layar (`LoginScreen`, `CatalogScreen`, `ProductDetailScreen`) disusun
dengan `StyleSheet` berbasis flexbox (`flex`, `flexDirection`, `justifyContent`,
`alignItems`) — tidak ada ukuran fixed pixel berlebihan, sehingga tampilan
otomatis menyesuaikan berbagai ukuran layar HP.

</details>

<details>
<summary><strong>2. Component Architecture</strong></summary>

<br>

7 komponen reusable di `src/components/` (minimum soal: 3):

| Komponen | Fungsi | Dipakai di |
|---|---|---|
| `AppButton` | Tombol primary/secondary + loading state | Login, Register, Detail, Profil |
| `InputField` | Input + ikon + toggle password | Login, Register |
| `ProductCard` | Kartu produk + badge | Katalog **&** Wishlist |
| `SearchBar` | Kolom pencarian | Katalog |
| `CategoryFilter` | Chip filter kategori | Katalog |
| `StatusView` | Tampilan loading/error/kosong | Katalog, Detail |
| `CustomTabBar` | Floating bottom tab bar | Seluruh Main Tabs |

</details>

<details>
<summary><strong>3. Lists (FlatList)</strong></summary>

<br>

`FlatList` dipakai di `CatalogScreen` (grid 2 kolom) dan `WishlistScreen`,
lengkap dengan `keyExtractor` agar setiap item punya identitas unik dan
`renderItem` untuk render tiap kartu — ringan meski data banyak karena
FlatList bersifat *virtualized* (hanya render item yang terlihat di layar).

</details>

<details>
<summary><strong>4. State & Hooks</strong></summary>

<br>

Fitur pencarian & filter kategori di `CatalogScreen`:

```js
const [searchQuery, setSearchQuery] = useState('');
const [selectedCategory, setSelectedCategory] = useState('Semua');
const debouncedQuery = useDebounce(searchQuery, 300);   // custom hook anti-lag
const filteredProducts = useMemo(() => { ... }, [products, selectedCategory, debouncedQuery]);
```

- `useDebounce` — menunda filter 300ms setelah user berhenti mengetik
- `useMemo` — filter hanya dihitung ulang saat dependency berubah, bukan setiap render

</details>

<details>
<summary><strong>5. Form</strong></summary>

<br>

Validasi terpusat di `src/utils/validators.js`, dijalankan **sebelum** request
API dikirim:

- `LoginScreen` — validasi username/email + panjang password
- `RegisterScreen` — validasi nama, format email (regex), panjang password,
  dan kecocokan konfirmasi password

Error ditampilkan inline per field lewat prop `error` di `InputField`.

</details>

<details>
<summary><strong>6. Navigasi</strong></summary>

<br>

```
RootNavigator          ← cek status login
 ├─ belum login  → AuthStack (Login, Register)
 └─ sudah login  → MainTabs (Home, Wishlist, Profil)
                     ├─ HomeStack     → Catalog → ProductDetail
                     └─ WishlistStack → Wishlist → ProductDetail
```

`RootNavigator` mengecek `user` dari `AuthContext` — jika belum login, hanya
`AuthStack` yang bisa diakses, tidak bisa loncat ke tab manapun.

</details>

<details>
<summary><strong>7. Networking (API)</strong></summary>

<br>

Semua request ke DummyJSON terpusat di `src/services/api.js` dengan
`try/catch` agar error jaringan tidak membuat aplikasi crash. Status eksplisit
(`loading` / `success` / `error`) dikelola lewat custom hook `useProducts.js`
dan ditampilkan via komponen `StatusView` (spinner, pesan error + tombol
"Coba Lagi", atau data asli).

</details>

<details>
<summary><strong>Bonus: State Management Global</strong></summary>

<br>

Menggunakan **React Context API** (bukan Redux, karena skala MVP masih kecil):

- `AuthContext` — status login, persisten via `AsyncStorage`
- `WishlistContext` — data wishlist, persisten via `AsyncStorage`

</details>

##  Catatan Desain

**Kategori kustom bertema kampus** — DummyJSON tidak memiliki kategori "barang
bekas mahasiswa" secara native. Kategori asli API (`smartphones`, `furniture`,
`womens-dresses`, dst.) dipetakan ke label bertema kampus (`Elektronik`,
`Fashion`, `Kos & Kamar`, `Kendaraan`, `Lainnya`) lewat `src/utils/categoryMap.js`.
Data produk (harga, gambar, stok, deskripsi) tetap 100% berasal dari API —
hanya label kategori yang ditransformasi untuk keperluan tampilan.

##  Known Limitations (MVP)

- Register tidak benar-benar persist ke server (keterbatasan API publik DummyJSON)
- Wishlist disimpan lokal per-device via `AsyncStorage` (tidak sinkron antar device)
- Kategori "Kendaraan" bisa kosong jika DummyJSON memang tidak punya data produk
  otomotif saat diakses — bukan bug aplikasi
- Tidak ada fitur checkout/pembayaran sungguhan (di luar cakupan tugas)

---

<div align="center">
<sub>Dibuat untuk keperluan Tugas Praktikum Pemrograman Mobile</sub>
</div>